import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getBrokerProperties, getBrokerSummary, submitProperty } from '../lib/endpoints';
import { Badge, Card, GlowCard, KineticLoader, StatCard, EmptyState } from '../components/ui';
import { formatINR, formatPct } from '../lib/format';

const statusTone = { LIVE: 'emerald', FUNDED: 'gold', HOLDING: 'navy', SOLD: 'gray', PENDING_APPROVAL: 'gray', REJECTED: 'danger', CANCELLED: 'gray', DRAFT: 'gray' };

export default function BrokerDashboard() {
  const [summary, setSummary] = useState(null);
  const [props, setProps] = useState(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.all([getBrokerSummary(), getBrokerProperties()])
      .then(([s, list]) => {
        if (cancelled) return;
        setSummary(s);
        setProps(Array.isArray(list) ? list : []);
      })
      .catch((e) => setError(e.message));
    return () => { cancelled = true; };
  }, []);

  const handleSubmit = async (id) => {
    setMsg('');
    try {
      await submitProperty(id);
      setMsg('Submitted for admin approval.');
      const list = await getBrokerProperties();
      setProps(Array.isArray(list) ? list : []);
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
