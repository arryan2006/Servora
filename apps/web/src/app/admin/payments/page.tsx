'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { usePayments, usePayouts, useMarkPayoutPaid } from '@/features/admin/queries2';
import { formatINR } from '@/lib/utils';

export default function PaymentsPage() {
  const { data, isLoading } = usePayments();
  if (isLoading || !data) return <p className="text-muted">Loading…</p>;

  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-2xl font-bold">Payments &amp; payouts</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Kpi label="To collect on completion" value={formatINR(data.kpis.toCollect)} />
        <Kpi label="Commission (captured)" value={formatINR(data.kpis.commission)} />
        <Kpi label="Pending payouts" value={formatINR(data.kpis.pendingPayouts)} />
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="px-4 py-2.5 font-medium">Job</th>
              <th className="px-4 py-2.5 font-medium">Customer</th>
              <th className="px-4 py-2.5 font-medium">Customer paid</th>
              <th className="px-4 py-2.5 font-medium">Engineer payout</th>
              <th className="px-4 py-2.5 font-medium">Commission</th>
              <th className="px-4 py-2.5 font-medium">State</th>
            </tr>
          </thead>
          <tbody>
            {data.transactions.map((t) => (
              <tr key={t.jobId} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{t.jobId}</td>
                <td className="px-4 py-3">{t.customer}</td>
                <td className="px-4 py-3">{t.customerPaid ? formatINR(t.customerPaid) : '—'}</td>
                <td className="px-4 py-3">{t.payout ? formatINR(t.payout) : '—'}</td>
                <td className="px-4 py-3">{t.commission ? formatINR(t.commission) : '—'}</td>
                <td className="px-4 py-3">
                  {t.state === 'captured' ? (
                    <Badge tone="success">Captured</Badge>
                  ) : (
                    <Badge tone="muted">Charges on completion</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PendingPayouts />
    </div>
  );
}

/** Manual payouts (§no-RazorpayX): admin transfers money and marks each paid with a UTR. */
function PendingPayouts() {
  const { data, isLoading } = usePayouts();
  const markPaid = useMarkPayoutPaid();

  const onMarkPaid = (id: string) => {
    const reference = window.prompt('Bank/UTR reference for this transfer (optional):') ?? undefined;
    markPaid.mutate({ id, reference: reference || undefined });
  };

  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-lg font-bold">Engineer payouts</h2>
      <p className="text-sm text-muted">
        Transfer the net amount to the engineer (UPI/bank), then mark it paid with the reference.
      </p>
      <div className="overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="px-4 py-2.5 font-medium">Payout</th>
              <th className="px-4 py-2.5 font-medium">Engineer</th>
              <th className="px-4 py-2.5 font-medium">Net amount</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium">Reference</th>
              <th className="px-4 py-2.5 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={6} className="px-4 py-3 text-muted">Loading…</td></tr>
            )}
            {!isLoading && (data?.length ?? 0) === 0 && (
              <tr><td colSpan={6} className="px-4 py-3 text-muted">No payouts yet.</td></tr>
            )}
            {data?.map((p) => (
              <tr key={p.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{p.bookingId}</td>
                <td className="px-4 py-3">{p.engineer}</td>
                <td className="px-4 py-3 font-medium">{formatINR(p.net)}</td>
                <td className="px-4 py-3">
                  {p.status === 'paid'
                    ? <Badge tone="success">Paid</Badge>
                    : <Badge tone="muted">Pending</Badge>}
                </td>
                <td className="px-4 py-3 font-mono text-xs">{p.reference ?? '—'}</td>
                <td className="px-4 py-3 text-right">
                  {p.status !== 'paid' && (
                    <Button
                      variant="primary"
                      onClick={() => onMarkPaid(p.id)}
                      disabled={markPaid.isPending}
                    >
                      Mark paid
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <div className="text-sm text-muted">{label}</div>
      <div className="mt-1 font-display text-2xl font-extrabold">{value}</div>
    </Card>
  );
}
