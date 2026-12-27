import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { user, logout } = useAuth();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/marketplace', label: 'Marketplace' },
    { to: '/investor/dashboard', label: 'Dashboard', show: user?.role === 'INVESTOR' },
    { to: '/broker/properties', label: 'Broker properties', show: user?.role === 'BROKER' },
    { to: '/admin/dashboard', label: 'Admin', show: user?.role === 'ADMIN' },
  ];

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-100 bg-surface/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-emerald-600 p-1.5 text-white">P</span>
            <span className="font-bold text-navy tracking-tight">PropShare</span>
          </div>

          <div className="hidden md:flex items-center gap-1 text-sm">
            {links
              .filter((l) => l.show !== false)
              .map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-navy"
                >
                  {l.label}
                </Link>
              ))}
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-text">{user.name}</span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100">
                  Log in
                </Link>
                <Link to="/register" className="px-4 py-1.5 rounded-lg text-sm text-white bg-emerald-600 hover:bg-emerald-700">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
