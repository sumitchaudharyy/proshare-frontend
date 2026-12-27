import { Link } from 'react-router';

export default function Forbidden() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl text-center">
        <h1 className="text-5xl font-bold text-danger mb-2">403</h1>
        <p className="text-lg text-text-secondary mb-8">You don't have access to this page</p>
        <Link to="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-white font-semibold bg-emerald-600 hover:bg-emerald-700">
          Go home
        </Link>
      </div>
    </div>
  );
}
