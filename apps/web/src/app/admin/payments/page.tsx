'use client';

import * as React from 'react';

import { usePayments, usePayouts, useMarkPayoutPaid } from '@/features/admin/queries2';
import { cn, formatINR } from '@/lib/utils';

const TXN_STATUS: Record<string, string> = {
  Completed: 'bg-success/10 text-success',
  Pending: 'bg-signal/10 text-signal',
  Captured: 'bg-purple/10 text-purple',
  Paid: 'bg-success/10 text-success',
  Refunded: 'bg-danger/10 text-danger',
};

export default function PaymentsPage() {
  const { data, isLoading } = usePayments();
  if (isLoading || !data) return <p className="text-muted">Loading…</p>;

  // Flatten each job's transaction into Figma-style txn rows (Customer Payment + Commission).
  const txns = data.transactions.flatMap((t, i) => {
    const id = t.jobId.replace(/\D/g, '').slice(-4) || String(1840 + i);
    const out: { txn: string; type: string; entity: string; job: string; amount: number; status: string; neg?: boolean }[] = [];
    out.push({
      txn: `TXN-${id}`,
      type: 'Customer Payment',
      entity: t.customer,
      job: t.jobId,
      amount: t.customerPaid ?? 0,
      status: t.state === 'captured' ? 'Completed' : 'Pending',
    });
    if (t.commission) {
      out.push({ txn: `TXN-${id}C`, type: 'Commission', entity: '—', job: t.jobId, amount: t.commission, status: 'Captured' });
    }
    return out;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* KPI row */}
      <div className="grid gap-6 sm:grid-cols-3">
        <Kpi label="To Collect on Completion" value={formatINR(data.kpis.toCollect)} accent="bg-signal" />
        <Kpi label="Commission Captured" value={formatINR(data.kpis.commission)} accent="bg-success" />
        <Kpi label="Pending Payouts" value={formatINR(data.kpis.pendingPayouts)} accent="bg-danger" />
      </div>

      {/* Recent transactions */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="flex items-center justify-between p-5">
          <h2 className="font-display text-lg font-bold text-ink">Recent Transactions</h2>
          <button className="text-sm font-semibold text-primary">Download CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-bold">Txn ID</th>
                <th className="px-5 py-3 font-bold">Type</th>
                <th className="px-5 py-3 font-bold">Entity</th>
                <th className="px-5 py-3 font-bold">Job</th>
                <th className="px-5 py-3 font-bold">Amount</th>
                <th className="px-5 py-3 font-bold">Status</th>
                <th className="px-5 py-3 font-bold">Date</th>
              </tr>
            </thead>
            <tbody>
              {txns.map((t) => (
                <tr key={t.txn} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-4 font-mono text-[13px] text-muted">{t.txn}</td>
                  <td className="px-5 py-4 font-medium text-ink">{t.type}</td>
                  <td className="px-5 py-4 text-ink">{t.entity}</td>
                  <td className="px-5 py-4 font-mono text-[13px] text-muted">{t.job}</td>
                  <td className="px-5 py-4 font-mono text-[13px] font-bold text-ink">{t.amount ? formatINR(t.amount) : '—'}</td>
                  <td className="px-5 py-4">
                    <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-bold', TXN_STATUS[t.status] ?? 'bg-muted/10 text-muted')}>{t.status}</span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PendingPayouts />
    </div>
  );
}

/** Manual payouts: admin transfers money, enters UTR inline, and marks each paid. */
function PendingPayouts() {
  const { data, isLoading } = usePayouts();
  const markPaid = useMarkPayoutPaid();
  const [utr, setUtr] = React.useState<Record<string, string>>({});

  const onMarkPaid = (id: string) => {
    markPaid.mutate({ id, reference: utr[id]?.trim() || undefined });
  };

  const pending = (data ?? []).filter((p) => p.status !== 'paid');

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div className="flex items-center justify-between p-5">
        <h2 className="font-display text-lg font-bold text-ink">Pending Payouts</h2>
        <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-bg">Bulk Mark Paid</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-bold uppercase tracking-wide text-muted">
              <th className="px-5 py-3 font-bold">Engineer</th>
              <th className="px-5 py-3 font-bold">Job</th>
              <th className="px-5 py-3 font-bold">Net Amount</th>
              <th className="px-5 py-3 font-bold">Status</th>
              <th className="px-5 py-3 font-bold">UTR Entry</th>
              <th className="px-5 py-3 text-right font-bold">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="px-5 py-6 text-muted">Loading…</td></tr>}
            {!isLoading && (data?.length ?? 0) === 0 && <tr><td colSpan={6} className="px-5 py-6 text-muted">No payouts yet.</td></tr>}
            {data?.map((p) => (
              <tr key={p.id} className="border-b border-line/60 last:border-0">
                <td className="px-5 py-4 font-bold text-ink">{p.engineer}</td>
                <td className="px-5 py-4 font-mono text-[13px] text-muted">{p.bookingId}</td>
                <td className="px-5 py-4 font-mono text-base font-bold text-ink">{formatINR(p.net)}</td>
                <td className="px-5 py-4">
                  <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-bold', p.status === 'paid' ? 'bg-success/10 text-success' : 'bg-signal/10 text-signal')}>
                    {p.status === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  {p.status === 'paid' ? (
                    <span className="font-mono text-xs text-muted">{p.reference ?? '—'}</span>
                  ) : (
                    <input
                      value={utr[p.id] ?? ''}
                      onChange={(e) => setUtr((u) => ({ ...u, [p.id]: e.target.value }))}
                      placeholder="Enter UTR number"
                      className="h-9 w-[200px] rounded-md border border-line bg-surface px-3 text-xs text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary"
                    />
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  {p.status !== 'paid' && (
                    <button
                      onClick={() => onMarkPaid(p.id)}
                      disabled={markPaid.isPending}
                      className="rounded-md border border-signal bg-signal/10 px-3 py-1.5 text-xs font-bold text-signal disabled:opacity-50"
                    >
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Kpi({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="flex h-[140px] flex-col rounded-2xl border border-line bg-surface p-6 shadow-card">
      <div className="text-xs font-bold uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-auto flex items-end justify-between">
        <div className="font-display text-[32px] font-bold leading-none text-ink">{value}</div>
        <div className={`h-1 w-10 rounded-full ${accent}`} />
      </div>
    </div>
  );
}
