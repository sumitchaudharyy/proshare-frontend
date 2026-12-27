import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl text-center">
        <h1 className="text-6xl font-bold text-navy mb-2">404</h1>
        <p className="text-lg text-text-secondary mb-8">Page not found</p>
        <Link to="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-white font-semibold bg-emerald-600 hover:bg-emerald-700">
          Go home
        </Link>
      </div>
    </div>
  );
}
