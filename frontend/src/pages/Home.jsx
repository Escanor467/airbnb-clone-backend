import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchListings } from '../api/listingsApi';
import SearchFilter from '../components/SearchFilter';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilters, setActiveFilters] = useState({});

  const loadListings = useCallback(async (filters = {}) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchListings(filters);
      setListings(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const handleSearch = (filters) => {
    setActiveFilters(filters);
    loadListings(filters);
  };

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Find your next stay
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Search destinations, book unique homes, and plan your next trip.
          </p>
        </div>

        {user && (
          <Link
            to="/listings/new"
            className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Add listing
          </Link>
        )}
      </div>

      <div className="mt-6">
        <SearchFilter onSearch={handleSearch} loading={loading} />
      </div>

      {Object.values(activeFilters).some(Boolean) && !loading && (
        <p className="mt-4 text-sm text-gray-500">
          Showing results
          {activeFilters.city ? ` in ${activeFilters.city}` : ''}
          {activeFilters.checkIn && activeFilters.checkOut
            ? ` for ${activeFilters.checkIn} to ${activeFilters.checkOut}`
            : ''}
        </p>
      )}

      {loading && (
        <p className="mt-8 text-gray-500">Loading listings...</p>
      )}

      {error && (
        <p className="mt-8 text-red-600">{error}</p>
      )}

      {!loading && !error && listings.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
          <p className="text-gray-600">No listings match your search.</p>
          {user ? (
            <Link to="/listings/new" className="mt-2 inline-block text-brand hover:text-brand-dark">
              Add a new listing
            </Link>
          ) : (
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your filters or sign in to create a listing.
            </p>
          )}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <Link
            key={listing._id}
            to={`/listings/${listing._id}`}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
          >
            {listing.images?.[0] ? (
              <img
                src={listing.images[0]}
                alt={listing.title}
                className="h-40 w-full object-cover"
              />
            ) : (
              <div className="h-40 bg-gradient-to-br from-brand/20 to-brand/5" />
            )}
            <div className="p-4">
              <h2 className="font-semibold text-gray-900">{listing.title}</h2>
              <p className="mt-1 text-sm text-gray-500">
                {listing.city}, {listing.country}
              </p>
              <p className="mt-2 font-medium text-gray-900">
                ${listing.price}{' '}
                <span className="font-normal text-gray-500">night</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Home;
