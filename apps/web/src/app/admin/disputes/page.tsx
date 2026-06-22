'use client';

import * as React from 'react';

import { useDisputes } from '@/features/admin/queries2';
import type { Dispute } from '@/lib/admin-data2';
import { cn } from '@/lib/utils';

function sevPill(s: string) {
  if (s === 'high' || s === 'critical') return 'bg-danger/10 text-danger';
  if (s === 'medium') return 'bg-signal/10 text-signal';
  return 'bg-success/10 text-success';
}
function statusPill(s: string) {
  if (s === 'resolved') return 'bg-success/10 text-success';
  if (s === 'rejected') return 'bg-danger/10 text-danger';
  if (s === 'under_review') return 'bg-purple/10 text-purple';
  return 'bg-signal/10 text-signal';
}
const statusLabel = (s: string) => (s === 'under_review' ? 'Under Review' : s.charAt(0).toUpperCase() + s.slice(1));

const FILTERS: { key: string; label: string }[] = [
  { key: 'open', label: 'Open' },
  { key: 'under_review', label: 'Under Review' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'rejected', label: 'Rejected' },
];

export default function DisputesPage() {
  const { data } = useDisputes();
  const [rows, setRows] = React.useState<Dispute[]>([]);
  const [filter, setFilter] = React.useState('open');
  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const resolve = (id: string, status: 'resolved' | 'rejected') =>
    setRows((r) => r.map((d) => (d.id === id ? { ...d, status } : d)));

  const counts = React.useMemo(() => {
    const c: Record<string, number> = { open: 0, under_review: 0, resolved: 0, rejected: 0 };
    rows.forEach((d) => { c[d.status] = (c[d.status] ?? 0) + 1; });
    return c;
  }, [rows]);

  const visible = rows.filter((d) => d.status === filter);

  return (
    <div className="flex flex-col gap-6">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors',
                active ? 'border-primary bg-primary text-bg' : 'border-line bg-surface text-muted hover:text-ink',
              )}
            >
              {f.label} ({counts[f.key] ?? 0})
            </button>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted shadow-card">
          No {statusLabel(filter).toLowerCase()} disputes.
        </div>
      )}

      <div className="flex flex-col gap-6">
        {visible.map((d) => {
          const actionable = d.status === 'open' || (d.status as string) === 'under_review';
          return (
            <section key={d.id} className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-card">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-lg font-bold text-ink capitalize">{d.category}</h3>
                  <span className={cn('rounded-full px-2.5 py-1 text-xs font-bold capitalize', sevPill(d.severity))}>{d.severity}</span>
                  <span className={cn('rounded-full px-2.5 py-1 text-xs font-bold', statusPill(d.status))}>{statusLabel(d.status)}</span>
                </div>
                <span className="text-xs text-muted">Logged 2h ago</span>
              </div>

              {/* Detail box */}
              <div className="flex flex-col gap-3 rounded-xl bg-bg p-5">
                <p className="text-sm text-ink">{d.context}</p>
                <div className="flex items-center gap-3 border-t border-line pt-3">
                  <span className="font-mono text-[13px] text-primary">{d.bookingId}</span>
                </div>
              </div>

              {/* Footer */}
              {actionable ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    placeholder="Add administrative notes here…"
                    className="h-11 w-full max-w-[500px] rounded-lg border border-line bg-surface px-3 text-xs text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex gap-3">
                    <button onClick={() => resolve(d.id, 'rejected')} className="rounded-lg border border-line px-6 py-2.5 text-sm font-semibold text-muted hover:text-ink">
                      Reject Dispute
                    </button>
                    <button onClick={() => resolve(d.id, 'resolved')} className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-bg">
                      Resolve &amp; Mark Paid
                    </button>
                  </div>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
