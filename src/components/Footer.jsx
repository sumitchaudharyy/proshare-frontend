import { Link } from 'react-router';

const FOOTER_LINKS = [
  { to: '/marketplace', label: 'Properties' },
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#faqs', label: 'FAQs' },
  { to: '/login', label: 'Sign in' },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-background">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-9 px-5 py-[30px] sm:px-10 lg:px-20">
        <Link
          to="/"
          className="self-start text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-navy"
        >
          PropShare
        </Link>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium leading-[1.42] tracking-[-0.01em] text-navy transition-colors hover:text-emerald-deep"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm font-normal leading-[1.42] tracking-[-0.01em] text-slate-muted">
          This is an academic project. No real money or securities are involved.
        </p>
      </div>
    </footer>
  );
}
