import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout() {
  const { user, logout, loading } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-2xl font-bold text-brand">
            airbnb
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link to="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            {!loading && user ? (
              <>
                <Link
                  to="/listings/new"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Add listing
                </Link>
                <span className="text-gray-600">Hi, {user.name}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-brand px-4 py-2 text-white hover:bg-brand-dark"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-white py-6 text-center text-sm text-gray-500">
        Airbnb Clone — MERN Capstone Project
      </footer>
    </div>
  );
}

export default Layout;
