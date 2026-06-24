import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchListingById } from '../api/listingsApi';
import BookingForm from '../components/BookingForm';

function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadListing = async () => {
      try {
        const data = await fetchListingById(id);
        setListing(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [id]);

  if (loading) {
    return <p className="text-gray-500">Loading listing...</p>;
  }

  if (error || !listing) {
    return (
      <div className="text-center">
        <p className="text-red-600">{error || 'Listing not found'}</p>
        <Link to="/" className="mt-4 inline-block text-brand hover:text-brand-dark">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <section>
      <Link to="/" className="text-sm text-brand hover:text-brand-dark">
        Back to listings
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          {listing.images?.[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="h-80 w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="h-80 rounded-2xl bg-gradient-to-br from-brand/20 to-brand/5" />
          )}

          <h1 className="mt-6 text-3xl font-bold text-gray-900">{listing.title}</h1>
          <p className="mt-2 text-gray-600">
            {listing.city}, {listing.country}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
            <span>{listing.propertyType}</span>
            <span>{listing.bedrooms} bedrooms</span>
            <span>{listing.bathrooms} bathrooms</span>
            <span>Up to {listing.maxGuests} guests</span>
          </div>

          <p className="mt-6 leading-relaxed text-gray-700">{listing.description}</p>

          {listing.host && (
            <p className="mt-4 text-sm text-gray-500">
              Hosted by {listing.host.name}
            </p>
          )}
        </div>

        <BookingForm listing={listing} />
      </div>
    </section>
  );
}

export default ListingDetail;
