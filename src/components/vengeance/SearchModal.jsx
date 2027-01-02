import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { listProperties } from '../../lib/endpoints';
import { filterProperties } from '../../lib/searchFilter';

function readProperties(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object' && Array.isArray(data.items)) return data.items;
  if (data && typeof data === 'object' && Array.isArray(data.properties)) return data.properties;
  return [];
}

export function SearchModal({ className }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [props, setProps] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    listProperties()
      .then((data) => {
        if (!cancelled) setProps(readProperties(data));
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Search properties
      </button>
    );
  }

  const visible = props ? filterProperties(props, query) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative max-w-md w-full rounded-xl bg-white p-6 shadow-xl">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close search">
          &times;
        </button>
        <input
          placeholder="Search by title or city…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
        {error ? (
          <p className="text-sm text-danger">{error}</p>
        ) : props && visible.length === 0 ? (
          <p className="text-sm text-text-secondary">No properties found</p>
        ) : (
          <ul className="space-y-2">
            {visible.map((p) => (
              <li key={p.id}>
                <Link to={`/properties/${p.id}`}>
                  <div className="flex justify-between gap-2">
                    <span className="font-semibold text-navy">{p.title}</span>
                    <span className="text-xs text-text-secondary">{p.city}</span>
                  </div>
                  <p className="text-xs text-text-secondary/80">{p.state}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
