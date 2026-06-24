import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-6xl font-bold text-brand">404</h1>
      <p className="mt-4 text-xl text-gray-600">Page not found</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-brand px-6 py-2 text-white hover:bg-brand-dark"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
