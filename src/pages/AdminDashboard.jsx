import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  listProperties,
  approveProperty,
  rejectProperty,
  getInvestStatus,
  getAdminStats,
  getAdminUsers,
} from '../lib/endpoints';
import { Badge, Button, Card, KineticLoader, StatCard, EmptyState } from '../components/ui';
import { formatINR } from '../lib/format';

const statusTone = { LIVE: 'emerald', FUNDED: 'gold', HOLDING: 'navy', SOLD: 'gray', PENDING_APPROVAL: 'gray', REJECTED: 'danger', CANCELLED: 'gray', DRAFT: 'gray' };

export default function AdminDashboard() {
  const [pending, setPending] = useState(null);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [rejectId, setRejectId] = useState(null);
  const [reason, setReason] = useState('');

  const loadPending = () =>
    listProperties({ status: 'PENDING_APPROVAL', limit: 50 })
      .then((data) => setPending(Array.isArray(data) ? data : data?.items || []));

  useEffect(() => {
    let cancelled = false;
    loadPending().catch((e) => setError(e.message));
    getAdminStats()
      .then((s) => { if (!cancelled) setStats(s); })
      .catch(() => { if (!cancelled) setStats(null); });
    getAdminUsers()
      .then((u) => { if (!cancelled) setUsers(Array.isArray(u) ? u : []); })
      .catch(() => { if (!cancelled) setUsers(null); });
    return () => { cancelled = true; };
  }, []);

  const doApprove = async (id) => {
    setMsg('');
    try {
      await approveProperty(id);
      setMsg('Property approved and live.');
      await loadPending();
    } catch (e) {
      setMsg(e.message || 'Approval failed');
    }
  };

  const doReject = async () => {
    if (!reason.trim()) return;
    setMsg('');
    try {
      await rejectProperty(rejectId, reason.trim());
      setMsg('Property rejected.');
      setRejectId(null);
      setReason('');
      await loadPending();
    } catch (e) {
      setMsg(e.message || 'Rejection failed');
    }
  };

  const doStatus = async (id, status) => {
    setMsg('');
    try {
      await getInvestStatus(id, status);
      setMsg(`Property moved to ${status}.`);
      await loadPending();
    } catch (e) {
      setMsg(e.message || 'Status change failed');
    }
  };

  if (error) return <p className="text-danger">{error}</p>;
  if (!pending) return <KineticLoader label="Loading admin dashboard…" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Admin dashboard</h1>
        <p className="text-sm text-text-secondary">Approvals, lifecycle and users</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label="Users" value={stats.users ?? stats.userCount ?? 0} hint="Registered accounts" />
          <StatCard label="Properties" value={stats.properties ?? stats.propertyCount ?? 0} hint="All statuses" />
          <StatCard label="Pending approvals" value={pending.length} hint="Awaiting your review" />
          <StatCard
            label="Total invested"
            value={stats.totalInvestedPaise ?? 0}
            hint="Across all investors"
            format={formatINR}
          />
        </div>
      )}

      {msg && <p className="text-sm text-emerald-700">{msg}</p>}

      <Card>
        <h3 className="mb-3 text-lg font-semibold text-navy">Pending approvals</h3>
        {pending.length === 0 ? (
          <EmptyState title="Nothing pending">All caught up — no properties await approval.</EmptyState>
        ) : (
          <div className="space-y-3">
            {pending.map((p) => (
              <div key={p.id} className="rounded-lg border border-gray-100 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link to={`/properties/${p.id}`} className="font-medium text-navy hover:underline">{p.title}</Link>
                  <Badge tone={statusTone[p.status] || 'gray'}>{p.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-text-secondary">{p.city}, {p.state} · {p.type}</p>
                <p className="mt-1 text-sm text-navy">{formatINR(p.valuation || 0)} · {p.totalUnits} units · {formatINR(p.unitPrice || 0)}/unit</p>
                {rejectId === p.id ? (
                  <div className="mt-2 space-y-2">
                    <input
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Rejection reason (required)"
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" variant="danger" onClick={doReject}>Confirm reject</Button>
                      <Button size="sm" variant="secondary" onClick={() => { setRejectId(null); setReason(''); }}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" onClick={() => doApprove(p.id)}>Approve</Button>
                    <Button size="sm" variant="secondary" onClick={() => setRejectId(p.id)}>Reject…</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <h3 className="mb-3 text-lg font-semibold text-navy">Users</h3>
        {users === null ? (
          <p className="text-sm text-text-secondary">User list unavailable.</p>
        ) : users.length === 0 ? (
          <EmptyState title="No users found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-text-secondary">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Active</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-gray-50">
                    <td className="py-2 text-navy">{u.name}</td>
                    <td className="py-2 text-text-secondary">{u.email}</td>
                    <td className="py-2"><Badge tone={u.role === 'ADMIN' ? 'navy' : 'gray'}>{u.role}</Badge></td>
                    <td className="py-2">
                      <Badge tone={u.isActive ? 'emerald' : 'danger'}>{u.isActive ? 'Active' : 'Deactivated'}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="mb-3 text-lg font-semibold text-navy">Lifecycle moves</h3>
        <p className="text-sm text-text-secondary mb-3">
          Funded properties can move to HOLDING; live properties can be cancelled with full refunds.
        </p>
        <LifecyclePanel onMove={doStatus} />
      </Card>
    </div>
  );
}

function LifecyclePanel({ onMove }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    Promise.all([
      listProperties({ status: 'FUNDED', limit: 50 }),
      listProperties({ status: 'LIVE', limit: 50 }),
      listProperties({ status: 'HOLDING', limit: 50 }),
    ])
      .then(([funded, live, holding]) => setRows([
        ...(Array.isArray(funded) ? funded : []).map((p) => ({ p, action: 'HOLDING' })),
        ...(Array.isArray(live) ? live : []).map((p) => ({ p, action: 'CANCELLED' })),
        ...(Array.isArray(holding) ? holding : []).map((p) => ({ p, action: null })),
      ]))
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <p className="text-sm text-danger">{err}</p>;
  if (!rows) return <KineticLoader label="Loading lifecycle…" />;
  if (rows.length === 0) return <EmptyState title="No properties in these stages" />;

  return (
    <div className="space-y-2">
      {rows.map(({ p, action }) => (
        <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
          <div>
            <Link to={`/properties/${p.id}`} className="text-sm font-medium text-navy hover:underline">{p.title}</Link>
            <p className="text-xs text-text-secondary">{p.city} · {p.status}</p>
          </div>
          {action && (
            <Button
              size="sm"
              variant={action === 'HOLDING' ? 'primary' : 'danger'}
              onClick={() => onMove(p.id, action)}
            >
              Move to {action}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
