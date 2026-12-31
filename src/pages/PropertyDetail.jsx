import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { getProperty, invest } from '../lib/endpoints';
import { Badge, Button, Card, Input, KineticLoader, ProgressBar } from '../components/ui';
import { AnimatedNumber } from '../components/vengeance/AnimatedNumber';
import { AnimatedTooltip } from '../components/vengeance/AnimatedTooltip';
import { formatINR, formatPct } from '../lib/format';

const statusTone = { LIVE: 'emerald', FUNDED: 'gold', HOLDING: 'navy', PENDING_APPROVAL: 'gray' };

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [investUnits, setInvestUnits] = useState('1');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getProperty(id)
      .then(setP)
      .catch((e) => setError(e.message || 'Failed to load property'));
  }, [id]);

  if (error) return <p className="text-danger">{error}</p>;
  if (!p) return <KineticLoader label="Loading property…" />;

  const soldPct = p.totalUnits ? (p.unitsSold / p.totalUnits) * 100 : 0;
  const canInvest = p.status === 'LIVE' && user?.role === 'INVESTOR';
  const remaining = Math.max(0, (p.totalUnits || 0) - (p.unitsSold || 0));
  const maxUnits = p.maxUnitsPerInvestor ? Math.min(p.maxUnitsPerInvestor, remaining) : remaining;

  const doInvest = async () => {
    setMsg('');
    const units = parseInt(investUnits, 10);
    if (!Number.isInteger(units) || units <= 0) {
      setMsg('Enter a positive whole number of units.');
      return;
    }
    if (units > maxUnits) {
      setMsg(`Only ${maxUnits} unit(s) can be bought right now.`);
      return;
    }
    try {
      // Idempotency key: a replay of the same request returns the stored response.
      await invest(p.id, units, crypto.randomUUID());
      setMsg('Units added! Refresh to see the updated balance.');
    } catch (e) {
      setMsg(e.message || 'Investment failed');
    }
  };

  return (
    <div className="space-y-6">
      <Link to="/marketplace" className="text-sm text-text-secondary hover:underline">
        ← Back to marketplace
      </Link>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-navy">{p.title}</h1>
          <p className="text-text-secondary">{p.city}, {p.state} · {p.type}</p>
          <Badge tone={statusTone[p.status] || 'gray'}>{p.status}</Badge>
          <p className="mt-4 leading-relaxed text-text">{p.description}</p>
          {p.images?.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {p.images.slice(0, 3).map((m) => (
                <div key={m} className="aspect-square rounded-lg bg-gray-100" />
              ))}
            </div>
          )}
        </div>
        <Card className="w-full lg:w-80">
          <h3 className="mb-4 text-lg font-semibold text-navy">Financials</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-text-secondary">Valuation</dt>
              <dd className="font-semibold text-navy">
                <AnimatedNumber value={p.valuation || 0} format={(v) => formatINR(v)} />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-secondary">Total units</dt>
              <dd className="font-semibold text-navy">{p.totalUnits}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-secondary">Unit price</dt>
              <dd className="font-semibold text-navy">
                <AnimatedNumber value={p.unitPrice || 0} format={(v) => formatINR(v)} />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-secondary">Sold</dt>
              <dd className="font-semibold text-navy">
                <AnimatedNumber value={p.unitsSold || 0} />/{p.totalUnits}
              </dd>
            </div>
          </dl>
          <div className="mt-4">
            <ProgressBar value={soldPct} />
            <p className="mt-1 text-xs text-text-secondary">
              {formatPct(p.unitsSold || 0, p.totalUnits || 1)} sold
            </p>
          </div>

          {canInvest && (
            <div className="mt-6 space-y-2">
              <Input
                label={`Units to buy (max ${maxUnits})`}
                type="number"
                value={investUnits}
                onChange={(e) => setInvestUnits(e.target.value)}
              />
              <AnimatedTooltip content="Buy fractional units of this property">
                <Button onClick={doInvest} variant="primary" className="w-full">Invest now</Button>
              </AnimatedTooltip>
              {msg && <p className="text-sm text-emerald-700">{msg}</p>}
            </div>
          )}
          {!user && (
            <p className="mt-4 text-sm text-text-secondary">
              Log in to invest.{' '}
              <Link to="/login" className="text-emerald-600 hover:underline">Sign in</Link>
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
