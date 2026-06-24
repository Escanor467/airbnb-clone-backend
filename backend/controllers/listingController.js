const Booking = require('../models/Booking');
const Listing = require('../models/Listing');

const createListing = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      city,
      country,
      propertyType,
      bedrooms,
      bathrooms,
      maxGuests,
    } = req.body;

    if (
      !title ||
      !description ||
      !price ||
      !city ||
      !country ||
      !propertyType ||
      bedrooms === undefined ||
      bathrooms === undefined ||
      !maxGuests
    ) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const imagePaths = (req.files || []).map(
      (file) => `/uploads/${file.filename}`
    );

    const listing = await Listing.create({
      title,
      description,
      price: Number(price),
      city,
      country,
      propertyType,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      maxGuests: Number(maxGuests),
      images: imagePaths,
      host: req.user._id,
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getListings = async (req, res) => {
  try {
    const { city, checkIn, checkOut, guests } = req.query;
    const filter = {};

    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    if (guests) {
      filter.maxGuests = { $gte: Number(guests) };
    }

    if (checkIn && checkOut) {
      const unavailableListingIds = await Booking.find({
        status: { $ne: 'cancelled' },
        checkIn: { $lt: new Date(checkOut) },
        checkOut: { $gt: new Date(checkIn) },
      }).distinct('listing');

      filter._id = { $nin: unavailableListingIds };
    }

    const listings = await Listing.find(filter)
      .populate('host', 'name email')
      .sort({ createdAt: -1 });

    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      'host',
      'name email'
    );

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createListing,
  getListings,
  getListingById,
};
