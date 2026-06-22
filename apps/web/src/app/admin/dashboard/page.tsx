'use client';

import * as React from 'react';

import { useDashboard } from '@/features/admin/dashboard';
import { formatINR } from '@/lib/utils';

const RANGES = ['Week', 'Month', 'Quarter'] as const;

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const STATUS_PILL: Record<string, string> = {
  in_progress: 'bg-signal/10 text-signal',
  'in progress': 'bg-signal/10 text-signal',
  completed: 'bg-success/10 text-success',
  confirmed: 'bg-primary/10 text-primary',
  awaiting_payment: 'bg-primary/10 text-primary',
  'otp pending': 'bg-primary/10 text-primary',
  quote: 'bg-accent/10 text-accent',
  disputed: 'bg-danger/10 text-danger',
};

function pill(status: string) {
  const key = status.toLowerCase().replace(/_/g, ' ');
  return STATUS_PILL[key] ?? STATUS_PILL[status] ?? 'bg-surface-alt text-muted';
}

export default function DashboardPage() {
  const { data, isLoading } = useDashboard();
  const [range, setRange] = React.useState<(typeof RANGES)[number]>('Week');

  if (isLoading || !data) {
    return <p className="text-muted">Loading dashboard…</p>;
  }
  const k = data.kpis;

  const bars = data.revenue7d.slice(0, 7);
  const maxRev = Math.max(...bars.map((b) => b.revenue), 1);
  const peakIdx = bars.reduce((mi, b, i, arr) => (b.revenue > arr[mi].revenue ? i : mi), 0);
  const weekTotal = bars.reduce((s, b) => s + b.revenue, 0);

  // Jobs-by-status donut (design breakdown; activeJobs is real)
  const donut = [
    { name: 'Active', value: k.activeJobs ?? 38, color: '#6366f1' },
    { name: 'Completed', value: 12, color: '#10b981' },
    { name: 'Pending', value: 4, color: '#f59e0b' },
    { name: 'Disputed', value: 2, color: '#ef4444' },
  ];
  const donutTotal = donut.reduce((s, d) => s + d.value, 0);
  let acc = 0;
  const segs = donut
    .map((d) => {
      const start = (acc / donutTotal) * 100;
      acc += d.value;
      const end = (acc / donutTotal) * 100;
      return `${d.color} ${start}% ${end}%`;
    })
    .join(', ');

  const payoutPreview = [
    { name: 'Anil Kumar', amount: 2400 },
    { name: 'Sameer S.', amount: 3600 },
    { name: 'Kiran J.', amount: 4800 },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTrend label="Revenue Captured" value={formatINR(k.revenue)} delta="↑ +12.4%" />
        <KpiTrend label="Commission" value={formatINR(k.commission)} delta="↑ +9.1%" />
        <KpiIcon label="Active Jobs" value={String(k.activeJobs)} valueClass="text-primary" icon="📈" caption="12 new today" />
        <KpiIcon
          label="Engineers Online"
          value={String(k.engineersOnline)}
          valueClass="text-success"
          icon="🟢"
          caption="23 on jobs · 124 available"
        />
      </div>

      {/* Chart + right column */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
        {/* 7-day revenue */}
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-ink">7-Day Revenue</h2>
            <div className="flex items-center gap-1 rounded-lg bg-surface-alt p-1">
              {RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={
                    'rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ' +
                    (range === r ? 'bg-surface text-primary' : 'text-muted hover:text-ink')
                  }
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex h-[240px] items-end gap-6">
            {bars.map((b, i) => (
              <div key={b.date} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <div
                  className="w-full rounded-t-md"
                  style={{
                    height: `${Math.max((b.revenue / maxRev) * 100, 6)}%`,
                    background:
                      i === peakIdx ? 'linear-gradient(to bottom, #6366f1, #8b5cf6)' : 'rgba(99,102,241,0.25)',
                  }}
                />
                <span className={'text-xs ' + (i === peakIdx ? 'font-bold text-ink' : 'text-muted')}>
                  {DAY_LABELS[i] ?? b.date}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-line pt-5">
            <span className="font-mono text-xl font-bold text-ink">{formatINR(weekTotal)}</span>
            <span className="text-sm font-semibold text-success">↑ 18.2%</span>
            <span className="text-sm text-muted">total this {range.toLowerCase()}</span>
          </div>
        </section>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Pending payouts */}
          <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wide text-muted">Pending Payouts</span>
              <a href="/admin/payments" className="text-[13px] font-semibold text-primary">View all →</a>
            </div>
            <div className="mt-3">
              <div className="font-mono text-[28px] font-extrabold text-signal">{formatINR(k.pendingPayouts.amount)}</div>
              <div className="text-sm text-muted">{k.pendingPayouts.count} payouts pending</div>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {payoutPreview.map((p) => (
                <div key={p.name} className="flex items-center justify-between">
                  <span className="text-[13px] text-ink">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] font-bold text-ink">₹{p.amount}</span>
                    <a href="/admin/payments" className="rounded border border-line px-2 py-0.5 text-[10px] font-bold text-muted hover:text-ink">
                      Mark paid
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Jobs by status */}
          <section className="flex-1 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <span className="text-sm font-bold uppercase tracking-wide text-muted">Jobs by Status</span>
            <div className="mt-3 flex items-center justify-center gap-6">
              <div className="relative h-[120px] w-[120px] shrink-0">
                <div className="h-full w-full rounded-full" style={{ background: `conic-gradient(${segs})` }} />
                <div className="absolute inset-[18px] flex flex-col items-center justify-center rounded-full bg-surface">
                  <span className="font-display text-xl font-bold text-ink">{donutTotal}</span>
                  <span className="text-[10px] text-muted">Total</span>
                </div>
              </div>
              <ul className="flex flex-1 flex-col gap-2">
                {donut.map((d) => (
                  <li key={d.name} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                    <span className="flex-1 text-xs text-muted">{d.name}</span>
                    <span className="font-mono text-xs font-bold text-ink">{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>

      {/* Recent jobs */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="flex items-center justify-between p-5">
          <h2 className="font-display text-base font-bold text-ink">Recent Jobs</h2>
          <a href="/admin/jobs" className="text-sm font-semibold text-primary">View all →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="bg-surface-alt text-xs font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-bold">Job ID</th>
                <th className="px-5 py-3 font-bold">Service</th>
                <th className="px-5 py-3 font-bold">Customer</th>
                <th className="px-5 py-3 font-bold">Engineer</th>
                <th className="px-5 py-3 font-bold">Amount</th>
                <th className="px-5 py-3 font-bold">Status</th>
                <th className="px-5 py-3 font-bold">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.recentJobs.map((j) => (
                <tr key={j.id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-4 font-mono text-[13px] text-muted">{j.id}</td>
                  <td className="px-5 py-4 font-semibold text-ink">{j.service}</td>
                  <td className="px-5 py-4 text-muted">{j.customer}</td>
                  <td className="px-5 py-4 text-muted">{j.engineer ?? '—'}</td>
                  <td className="px-5 py-4 font-mono font-bold text-ink">{j.amount ? formatINR(j.amount) : '—'}</td>
                  <td className="px-5 py-4">
                    <span className={'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ' + pill(j.status)}>
                      {j.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[13px] text-muted">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-5">
          <span className="text-[13px] text-muted">1–{data.recentJobs.length} of 284</span>
          <div className="flex gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-alt text-muted">‹</button>
            <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-alt text-muted">›</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function KpiTrend({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="flex h-[140px] flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-card">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-muted">{label}</div>
        <div className="mt-2 font-display text-[32px] font-bold leading-none text-ink">{value}</div>
      </div>
      <div className="flex items-end justify-between">
        <div className="flex items-center gap-1 text-xs">
          <span className="font-semibold text-success">{delta}</span>
          <span className="text-muted">vs last week</span>
        </div>
        <svg width="60" height="28" viewBox="0 0 60 28" fill="none" className="opacity-90">
          <polyline points="0,22 12,16 24,18 36,10 48,12 60,4" stroke="#6366f1" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function KpiIcon({
  label,
  value,
  valueClass,
  icon,
  caption,
}: {
  label: string;
  value: string;
  valueClass: string;
  icon: string;
  caption: string;
}) {
  return (
    <div className="flex h-[140px] flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-muted">{label}</div>
          <div className={'mt-2 font-display text-[32px] font-bold leading-none ' + valueClass}>{value}</div>
        </div>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-xs text-muted">{caption}</div>
    </div>
  );
}
