import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  getBrokerProperties,
  getBrokerSummary,
  submitProperty,
  createProperty,
} from '../lib/endpoints';
import { Badge, Card, GlowCard, KineticLoader, StatCard, EmptyState } from '../components/ui';
import { formatINR, formatPct } from '../lib/format';
import { buildPropertyPayload } from '../lib/propertyDraft';

const statusTone = { LIVE: 'emerald', FUNDED: 'gold', HOLDING: 'navy', SOLD: 'gray', PENDING_APPROVAL: 'gray', REJECTED: 'danger', CANCELLED: 'gray', DRAFT: 'gray' };

const EMPTY_DRAFT = {
  title: '',
  description: '',
  type: 'APARTMENT',
  address: '',
  city: '',
  state: '',
  pincode: '',
  areaSqft: '',
  valuation: '', // rupees
  totalUnits: '',
  minUnits: '1',
  maxUnitsPerInvestor: '',
  expectedAppreciationPct: '',
  rentalYieldPct: '',
  holdingPeriodMonths: '24',
  images: '', // comma-separated image URLs
};

// Broker creates a new listing draft. Valuation is entered in rupees and
// converted to paise; images are plain URLs (dev mode).
function DraftForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY_DRAFT);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      const payload = buildPropertyPayload(form);
      setBusy(true);
      const property = await createProperty(payload);
      setMsg(`Draft "${property.title}" created. Add at least 3 images before submitting for approval.`);
      setForm(EMPTY_DRAFT);
      onCreated?.();
    } catch (e) {
      setErr(e.message || 'Draft creation failed');
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <Card>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-navy">New listing</h3>
            <p className="text-sm text-text-secondary">Create a property draft, then submit it for admin approval.</p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="shrink-0 px-4 py-2 rounded-lg text-sm text-white bg-emerald-600 hover:bg-emerald-700"
          >
            + Create draft
          </button>
        </div>
      </Card>
    );
  }

  const field = 'w-full rounded-lg border border-gray-200 px-3 py-2 text-sm';

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-navy">Create listing draft</h3>
        <button onClick={() => setOpen(false)} className="text-sm text-text-secondary hover:underline">
          Close
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <input required placeholder="Title *" value={form.title} onChange={update('title')} className={field} />
        <select value={form.type} onChange={update('type')} className={field}>
          <option value="APARTMENT">Apartment</option>
          <option value="VILLA">Villa</option>
          <option value="COMMERCIAL">Commercial</option>
          <option value="PLOT">Plot</option>
          <option value="WAREHOUSE">Warehouse</option>
        </select>
        <input required placeholder="City *" value={form.city} onChange={update('city')} className={field} />
        <input placeholder="State" value={form.state} onChange={update('state')} className={field} />
        <input placeholder="Address" value={form.address} onChange={update('address')} className={field} />
        <input placeholder="Pincode" value={form.pincode} onChange={update('pincode')} className={field} />
        <input type="number" placeholder="Area (sq ft)" value={form.areaSqft} onChange={update('areaSqft')} className={field} />
        <input required type="number" min="1" step="any" placeholder="Valuation (₹) *" value={form.valuation} onChange={update('valuation')} className={field} />
        <input required type="number" min="1" placeholder="Total units *" value={form.totalUnits} onChange={update('totalUnits')} className={field} />
        <input type="number" min="1" placeholder="Min units / investor" value={form.minUnits} onChange={update('minUnits')} className={field} />
        <input type="number" min="1" placeholder="Max units / investor" value={form.maxUnitsPerInvestor} onChange={update('maxUnitsPerInvestor')} className={field} />
        <input type="number" step="any" placeholder="Expected appreciation % p.a." value={form.expectedAppreciationPct} onChange={update('expectedAppreciationPct')} className={field} />
        <input type="number" step="any" placeholder="Rental yield % p.a." value={form.rentalYieldPct} onChange={update('rentalYieldPct')} className={field} />
        <input type="number" min="1" placeholder="Holding period (months)" value={form.holdingPeriodMonths} onChange={update('holdingPeriodMonths')} className={field} />
        <input placeholder="Image URLs (comma-separated, 3+ to submit)" value={form.images} onChange={update('images')} className={`${field} sm:col-span-2`} />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={update('description')}
          rows="3"
          className={`${field} sm:col-span-2 lg:col-span-3`}
        />
        {err && <p className="text-sm text-danger sm:col-span-2 lg:col-span-3">{err}</p>}
        {msg && <p className="text-sm text-emerald-700 sm:col-span-2 lg:col-span-3">{msg}</p>}
        <div className="sm:col-span-2 lg:col-span-3">
          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 rounded-lg text-sm text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
          >
            {busy ? 'Saving…' : 'Save draft'}
          </button>
        </div>
      </form>
    </Card>
  );
}

export default function BrokerDashboard() {
  const [summary, setSummary] = useState(null);
  const [props, setProps] = useState(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const reload = useCallback(async () => {
    try {
      const [s, list] = await Promise.all([getBrokerSummary(), getBrokerProperties()]);
      setSummary(s);
      setProps(Array.isArray(list) ? list : []);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const handleSubmit = async (id) => {
    setMsg('');
    try {
      await submitProperty(id);
      setMsg('Submitted for admin approval.');
      await reload();
    } catch (e) {
      setMsg(e.message || 'Submission failed');
    }
  };

  if (error) return <p className="text-danger">{error}</p>;
  if (!summary && !props) return <KineticLoader label="Loading broker dashboard…" />;

  const s = summary?.summary || {};
  const items = summary?.items || [];
  const listed = s.listed ?? items.length;
  const live = s.live ?? items.filter((i) => i.property?.status === 'LIVE').length;
  const funded = s.funded ?? items.filter((i) => i.property?.status === 'FUNDED').length;
  const totalRaised = s.totalRaised ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Broker dashboard</h1>
        <p className="text-sm text-text-secondary">Your listings and funding at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Listed properties" value={listed} hint="Your submissions" />
        <StatCard label="Live" value={live} hint="Awaiting full funding" />
        <StatCard label="Fully funded" value={funded} hint="Ready for holding" />
        <StatCard label="Total raised" value={totalRaised} hint="Units sold × unit price" format={formatINR} />
      </div>

      <DraftForm onCreated={reload} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="mb-3 text-lg font-semibold text-navy">Your properties</h3>
          {props.length === 0 ? (
            <EmptyState title="No properties yet">Submit a draft to get it listed.</EmptyState>
          ) : (
            <div className="space-y-3">
              {props.map((p) => {
                const soldPct = p.totalUnits ? (p.unitsSold / p.totalUnits) * 100 : 0;
                const actionable = p.status === 'DRAFT' || p.status === 'REJECTED';
                return (
                  <div key={p.id} className="rounded-lg border border-gray-100 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link to={`/properties/${p.id}`} className="font-medium text-navy hover:underline">{p.title}</Link>
                      <Badge tone={statusTone[p.status] || 'gray'}>{p.status}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-text-secondary">{p.city}, {p.state} · {p.type}</p>
                    <div className="mt-2">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${soldPct}%` }} />
                      </div>
                      <p className="mt-1 text-xs text-text-secondary">
                        {p.unitsSold}/{p.totalUnits} units sold ({formatPct(p.unitsSold || 0, p.totalUnits || 1)})
                      </p>
                    </div>
                    {actionable && (
                      <button
                        onClick={() => handleSubmit(p.id)}
                        className="mt-2 px-3 py-1.5 rounded-lg text-sm text-white bg-emerald-600 hover:bg-emerald-700"
                      >
                        Submit for approval
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {msg && <p className="mt-3 text-sm text-emerald-700">{msg}</p>}
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="mb-3 text-lg font-semibold text-navy">Funding overview</h3>
            {items.length === 0 ? (
              <p className="text-sm text-text-secondary">No properties to show yet.</p>
            ) : (
              items.map((i) => (
                <div key={i.property?.id} className="py-2 border-b border-gray-50 last:border-0">
                  <p className="text-sm font-medium text-navy">{i.property?.title}</p>
                  <p className="text-xs text-text-secondary">
                    {Math.round(i.fundingPct ?? 0)}% funded · {i.investorCount ?? 0} investors
                  </p>
                </div>
              ))
            )}
          </Card>
          <GlowCard className="text-center">
            <p className="text-sm text-text-secondary">Need to edit a draft?</p>
            <p className="mt-1 text-sm text-text-secondary">Open a property from your list to update it.</p>
          </GlowCard>
        </div>
      </div>
    </div>
  );
}
