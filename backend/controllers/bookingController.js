const Booking = require('../models/Booking');
const Listing = require('../models/Listing');

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const calculateNights = (checkIn, checkOut) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  return Math.ceil((end - start) / MS_PER_DAY);
};

const hasDateOverlap = async (listingId, checkIn, checkOut, excludeBookingId) => {
  const query = {
    listing: listingId,
    status: { $ne: 'cancelled' },
    checkIn: { $lt: new Date(checkOut) },
    checkOut: { $gt: new Date(checkIn) },
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  const overlap = await Booking.findOne(query);
  return Boolean(overlap);
};

const createBooking = async (req, res) => {
  try {
    const { listingId, checkIn, checkOut, guests } = req.body;

    if (!listingId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        message: 'Please provide listingId, checkIn, checkOut, and guests',
      });
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.host.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot book your own listing' });
    }

    const nights = calculateNights(checkIn, checkOut);

    if (nights <= 0) {
      return res.status(400).json({ message: 'Check-out must be after check-in' });
    }

    const checkInDate = new Date(checkIn);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      return res.status(400).json({ message: 'Check-in date cannot be in the past' });
    }

    if (Number(guests) > listing.maxGuests) {
      return res.status(400).json({
        message: `This listing allows a maximum of ${listing.maxGuests} guests`,
      });
    }

    const unavailable = await hasDateOverlap(listingId, checkIn, checkOut);

    if (unavailable) {
      return res.status(400).json({ message: 'Selected dates are not available' });
    }

    const totalPrice = nights * listing.price;

    const booking = await Booking.create({
      listing: listingId,
      guest: req.user._id,
      checkIn,
      checkOut,
      guests: Number(guests),
      totalPrice,
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('listing', 'title city country price images')
      .populate('guest', 'name email');

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ guest: req.user._id })
      .populate('listing', 'title city country price images')
      .sort({ checkIn: 1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  hasDateOverlap,
};
