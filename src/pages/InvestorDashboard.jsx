import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getWallet, getTransactions, getPortfolio, topup } from '../lib/endpoints';
import { Card, KineticLoader, StatCard, EmptyState } from '../components/ui';
import { GlassDock } from '../components/vengeance/GlassDock';
import { formatINR } from '../lib/format';
import { paiseFromRupees, paymentIdForTopup } from '../lib/money';
import { cn } from '../lib/utils';

export default function InvestorDashboard() {
  const { user } = useAuth();
  const [wallet, setWallet] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  // Top-up form state
  const [topAmount, setTopAmount] = useState('');
  const [topPaymentId, setTopPaymentId] = useState('');
  const [topMsg, setTopMsg] = useState('');
  const [topErr, setTopErr] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [w, pf, tx] = await Promise.all([getWallet(), getPortfolio(), getTransactions()]);
      setWallet(w);
      setPortfolio(pf);
      setTxs(Array.isArray(tx) ? tx : []);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleTopUp = async (e) => {
    e.preventDefault();
    setTopMsg('');
    setTopErr('');
    try {
      const paise = paiseFromRupees(topAmount);
      const paymentId = paymentIdForTopup(topPaymentId);
      await topup(paise, paymentId);
      setTopAmount('');
      setTopPaymentId('');
      setTopMsg('Top-up credited.');
      await load();
    } catch (err) {
      setTopErr(err.message || 'Top-up failed');
    }
  };

  if (loading) return <KineticLoader label="Loading dashboard…" />;
  if (err) return <p className="text-danger">{err}</p>;

  const balance = wallet?.balancePaise != null ? wallet.balancePaise : 0;
  const totalInvested = portfolio?.totalInvestedPaise != null ? portfolio.totalInvestedPaise : 0;
  const holdingsCount = portfolio?.holdings?.length ?? 0;
  const estimatedValue = portfolio?.estimatedValuePaise != null ? portfolio.estimatedValuePaise : totalInvested;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Investor dashboard</h1>
        <p className="text-sm text-text-secondary">{user?.name} · {user?.role}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Wallet balance" value={balance} hint="Add money to invest" format={formatINR} />
        <StatCard label="Total invested" value={totalInvested} hint="Across your holdings" format={formatINR} />
        <StatCard label="Estimated value" value={estimatedValue} hint="Appreciation-adjusted estimate" format={formatINR} />
        <StatCard label="Holdings" value={holdingsCount} hint="Properties you own units in" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="flex-1">
          <h3 className="mb-3 text-lg font-semibold text-navy">Wallet activity</h3>
          {txs.length === 0 ? (
            <EmptyState title="No transactions yet" />
          ) : (
            <div className="space-y-3">
              {txs.slice(0, 6).map((t) => (
                <div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div>
                    <p className="text-sm font-medium text-navy">{t.type}</p>
                    <p className="text-xs text-text-secondary">{new Date(t.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={cn('font-semibold text-sm', t.direction === 'CREDIT' ? 'text-emerald-700' : 'text-danger')}>
                    {t.direction === 'CREDIT' ? '+' : '−'} {formatINR(t.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="flex-1">
          <h3 className="mb-3 text-lg font-semibold text-navy">Your holdings</h3>
          {holdingsCount === 0 ? (
            <EmptyState title="No holdings yet" />
          ) : (
            <div className="space-y-3">
              {portfolio.holdings.slice(0, 6).map((h) => (
                <div key={h.propertyId} className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div>
                    <p className="text-sm font-medium text-navy">{h.title}</p>
                    <p className="text-xs text-text-secondary">{h.units} units</p>
                  </div>
                  <span className="font-semibold text-sm text-navy">{formatINR(h.amount)}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="flex-1 flex flex-col justify-between p-6">
          <div>
            <h3 className="mb-3 text-lg font-semibold text-navy">Top up wallet (mock)</h3>
            <p className="text-xs text-text-secondary mb-3">No real money — simulated top-up only.</p>
            <form onSubmit={handleTopUp} className="space-y-3">
              <input
                type="number"
                min="1"
                step="any"
                placeholder="Amount (₹)"
                value={topAmount}
                onChange={(e) => setTopAmount(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Mock payment ID (optional)"
                value={topPaymentId}
                onChange={(e) => setTopPaymentId(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
              {topMsg && <p className="text-sm text-emerald-700">{topMsg}</p>}
              {topErr && <p className="text-sm text-danger">{topErr}</p>}
              <button type="submit" className="w-full px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                Add money
              </button>
            </form>
          </div>
        </Card>
      </div>

      <GlassDock
        items={[
          { title: 'Marketplace', icon: '🏠', href: '/marketplace' },
          { title: 'Home', icon: '🏡', href: '/' },
        ]}
      />
    </div>
  );
}
