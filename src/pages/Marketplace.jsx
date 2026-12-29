import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { listProperties } from '../lib/endpoints';
import { Badge, KineticLoader, EmptyState, ProgressBar } from '../components/ui';
import GlowBorderCard from '../components/vengeance/GlowBorderCard';
import { formatINR, formatPct } from '../lib/format';

const statusTone = {
  LIVE: 'emerald',
  FUNDED: 'gold',
  HOLDING: 'navy',
  PENDING_APPROVAL: 'gray',
};

export default function Marketplace() {
  const [props, setProps] = useState(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [type, setType] = useState('ALL');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    listProperties()
      .then((data) => setProps(Array.isArray(data) ? data : data?.items || data?.properties || []))
      .catch((e) => setError(e.message));
  }, []);

  const visible = (props || []).filter(
    (p) => (p.status === 'LIVE' || p.status === 'FUNDED'),
  );

  const filtered = visible
    .filter((p) => (type === 'ALL' ? true : p.type === type))
    .filter((p) =>
      q ? [p.title, p.city, p.state].filter(Boolean).join(' ').toLowerCase().includes(q.toLowerCase()) : true,
    )
    .sort((a, b) => {
      if (sort === 'priceAsc') return (a.unitPrice || 0) - (b.unitPrice || 0);
      if (sort === 'priceDesc') return (b.unitPrice || 0) - (a.unitPrice || 0);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Marketplace</h1>
          <p className="text-sm text-text-secondary">Live and fully funded properties</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title or city…"
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
          />
          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm">
            <option value="ALL">All types</option>
            <option value="APARTMENT">Apartment</option>
            <option value="VILLA">Villa</option>
            <option value="COMMERCIAL">Commercial</option>
            <option value="PLOT">Plot</option>
            <option value="WAREHOUSE">Warehouse</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm">
            <option value="newest">Newest</option>
            <option value="priceAsc">Unit price ↑</option>
            <option value="priceDesc">Unit price ↓</option>
          </select>
        </div>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}
      {!props && !error && <KineticLoader label="Loading properties…" />}

      {props && filtered.length === 0 && (
        <EmptyState title="No properties match your filters">
          Try a different search or type.
        </EmptyState>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => {
          const soldPct = p.totalUnits ? (p.unitsSold / p.totalUnits) * 100 : 0;
          return (
            <Link key={p.id} to={`/properties/${p.id}`} className="block">
              <GlowBorderCard
                className="h-full"
                contentClassName="flex flex-col items-stretch justify-start text-left p-5"
              >
                <div className="flex items-start justify-between mb-3">
                  <Badge tone={statusTone[p.status] || 'gray'}>{p.status}</Badge>
                  <span className="text-xs text-text-secondary">{p.city}</span>
                </div>
                <h3 className="font-semibold text-navy">{p.title}</h3>
                <p className="mt-1 text-sm text-text-secondary line-clamp-2">{p.description}</p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-text-secondary">Valuation</p>
                    <p className="font-semibold text-navy">{formatINR(p.valuation || 0)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Unit price</p>
                    <p className="font-semibold text-navy">{formatINR(p.unitPrice || 0)}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <ProgressBar value={soldPct} />
                  <p className="mt-1 text-xs text-text-secondary">
                    {p.unitsSold}/{p.totalUnits} units sold ({formatPct(p.unitsSold || 0, p.totalUnits || 1)})
                  </p>
                </div>
              </GlowBorderCard>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
