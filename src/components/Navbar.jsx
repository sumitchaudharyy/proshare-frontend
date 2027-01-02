import { Link, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { SearchModal } from './vengeance/SearchModal';

const NAV_LINKS = [
  { to: '/marketplace', label: 'Properties' },
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#faqs', label: 'FAQs' },
];

const DASHBOARDS = {
  INVESTOR: { to: '/investor/dashboard', label: 'Dashboard' },
  BROKER: { to: '/broker/dashboard', label: 'Broker dashboard' },
  ADMIN: { to: '/admin/dashboard', label: 'Admin' },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  // The design nav sits absolutely on the landing page and sticks on other pages.
  const overlay = pathname === '/';

  const linkClass = cn(
    'text-base font-medium leading-[1.42] tracking-[-0.01em] transition-colors',
    overlay ? 'text-white hover:text-white/80' : 'text-navy hover:text-emerald-deep',
  );

  const dashboard = user ? DASHBOARDS[user.role] : null;

  return (
    <header
      className={cn(
        'z-40 w-full',
        overlay ? 'absolute inset-x-0 top-0' : 'sticky top-0 border-b border-line bg-surface/80 backdrop-blur',
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-5 sm:px-10 lg:px-20 lg:py-[30px]">
        <Link
          to="/"
          className={cn(
            'shrink-0 text-[26px] font-bold leading-none tracking-[-0.04em] sm:text-3xl lg:text-[36px]',
            overlay ? 'text-white' : 'text-navy',
          )}
        >
          PropShare
        </Link>

        <nav className="hidden items-center gap-[38px] md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </Link>
          ))}
          {dashboard && (
            <Link to={dashboard.to} className={linkClass}>
              {dashboard.label}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          {!overlay && (
            <SearchModal className={cn(linkClass, 'hidden sm:inline-block')} />
          )}
          {user ? (
            <>
              <span
                className={cn(
                  'hidden text-base font-medium leading-[1.42] tracking-[-0.01em] sm:inline',
                  overlay ? 'text-white' : 'text-navy',
                )}
              >
                {user.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className={cn(
                  'text-base font-medium leading-[1.42] tracking-[-0.01em]',
                  overlay ? 'text-white hover:text-white/80' : 'text-navy hover:text-emerald-deep',
                )}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkClass}>
                Sign in
              </Link>
              <Link
                to="/register"
                className={cn(
                  'inline-flex items-center rounded-[30px] px-[23px] py-[13px] text-base font-semibold leading-[1.42] tracking-[-0.01em] transition-colors',
                  overlay ? 'bg-white text-navy hover:bg-white/90' : 'bg-navy text-white hover:bg-navy/90',
                )}
              >
                Get started <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
