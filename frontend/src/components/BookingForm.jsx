import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBooking } from '../api/bookingsApi';
import { useAuth } from '../context/AuthContext';

function BookingForm({ listing }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const totalPrice = nights * listing.price;

  const handleBook = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);

    try {
      await createBooking({
        listingId: listing._id,
        checkIn,
        checkOut,
        guests: Number(guests),
      });

      setSuccess('Booking confirmed!');
      setCheckIn('');
      setCheckOut('');
      setGuests(1);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-2xl font-bold text-gray-900">
        ${listing.price}
        <span className="text-base font-normal text-gray-500"> / night</span>
      </p>

      <form className="mt-4 space-y-4" onSubmit={handleBook}>
        <div>
          <label htmlFor="booking-checkIn" className="block text-sm font-medium text-gray-700">
            Check-in
          </label>
          <input
            id="booking-checkIn"
            type="date"
            required
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div>
          <label htmlFor="booking-checkOut" className="block text-sm font-medium text-gray-700">
            Check-out
          </label>
          <input
            id="booking-checkOut"
            type="date"
            required
            min={checkIn || undefined}
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div>
          <label htmlFor="booking-guests" className="block text-sm font-medium text-gray-700">
            Guests
          </label>
          <input
            id="booking-guests"
            type="number"
            min="1"
            max={listing.maxGuests}
            required
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <p className="mt-1 text-xs text-gray-500">
            Maximum {listing.maxGuests} guests
          </p>
        </div>

        {nights > 0 && (
          <div className="rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>
                ${listing.price} x {nights} nights
              </span>
              <span>${totalPrice}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-gray-200 pt-2 font-semibold">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Booking...' : user ? 'Book now' : 'Sign in to book'}
        </button>
      </form>
    </div>
  );
}

export default BookingForm;
