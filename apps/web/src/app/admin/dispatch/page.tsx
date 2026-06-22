'use client';

import * as React from 'react';

import { candidatesFor, useDispatchQueue } from '@/features/admin/queries';
import type { DispatchJob } from '@/lib/admin-data';
import { cn } from '@/lib/utils';

export default function DispatchPage() {
  const { data } = useDispatchQueue();
  const [queue, setQueue] = React.useState<DispatchJob[]>([]);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [auto, setAuto] = React.useState(true);
  React.useEffect(() => {
    if (data) {
      setQueue(data);
      setSelected((s) => s ?? data[0]?.id ?? null);
    }
  }, [data]);

  const job = queue.find((j) => j.id === selected) ?? null;
  const candidates = job ? [...candidatesFor(job.id)].sort((a, b) => a.score - b.score) : [];

  const assign = (jobId: string) => {
    setQueue((q) => q.filter((j) => j.id !== jobId));
    setSelected((s) => (s === jobId ? null : s));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Stats row */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Unassigned Bookings" value={String(queue.length)} sub="Requires immediate attention" valueClass="text-danger" />
        <Stat label="Engineers Online" value="124" sub="23 active · 101 standby" valueClass="text-success" />
        <Stat label="Avg Assignment Time" value="2.4 min" sub="↑ 12% from yesterday" valueClass="text-primary" />
        <div className="flex h-[140px] flex-col justify-between rounded-2xl border border-line bg-surface p-5">
          <span className="text-[11px] font-bold uppercase tracking-wide text-muted">Auto-Assign Status</span>
          <div className="flex items-center gap-2">
            <span className={cn('h-2.5 w-2.5 rounded-full', auto ? 'bg-success' : 'bg-muted')} />
            <span className="font-display text-xl font-bold text-ink">{auto ? 'Active' : 'Paused'}</span>
          </div>
          <button
            onClick={() => setAuto((a) => !a)}
            className={cn('relative h-6 w-12 rounded-full transition-colors', auto ? 'bg-success' : 'bg-surface-alt')}
          >
            <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all', auto ? 'left-[26px]' : 'left-0.5')} />
          </button>
        </div>
      </div>

      {/* Panels */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Unassigned queue */}
        <section className="flex w-full shrink-0 flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-card lg:w-[400px]">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg font-bold text-ink">Unassigned Queue</h2>
            <span className="rounded-full bg-danger px-2.5 py-1 text-[11px] font-bold text-white">{queue.length} PENDING</span>
          </div>
          <div className="flex flex-col gap-3">
            {queue.map((j, i) => {
              const active = selected === j.id;
              return (
                <button
                  key={j.id}
                  onClick={() => setSelected(j.id)}
                  className={cn(
                    'flex flex-col gap-2 rounded-xl p-3.5 text-left transition-colors',
                    active ? 'border-l-[3px] border-primary bg-[#1e2235]' : 'bg-surface-alt hover:bg-surface-alt/70',
                  )}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-muted">{j.id}</span>
                    <span className="font-semibold text-signal">⏰ {(i + 1) * 4 + (i === 0 ? 0 : 4)} min ago</span>
                  </div>
                  <span className="text-sm font-bold text-ink">{j.service}</span>
                  <span className="text-[13px] text-muted">{j.customer} · {j.address}</span>
                </button>
              );
            })}
            {queue.length === 0 && <p className="text-sm text-muted">Queue is clear. 🎉</p>}
          </div>
        </section>

        {/* Best matches */}
        <section className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-ink">{job ? `Best Matches for ${job.id}` : 'Best Matches'}</h2>
            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-line px-4 py-2 text-[13px] font-semibold text-muted hover:text-ink">Refresh</button>
              <button
                disabled={!job || candidates.length === 0}
                onClick={() => job && assign(job.id)}
                className="rounded-lg bg-gradient-to-r from-primary to-purple px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40"
              >
                Auto-assign
              </button>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative h-60 overflow-hidden rounded-2xl border border-line bg-[#0f172a]">
            <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(var(--ink) 1px,transparent 1px),linear-gradient(90deg,var(--ink) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
            {/* route line */}
            <div className="absolute left-[42%] top-[44%] h-0.5 w-24 rotate-[28deg] bg-primary/50" />
            <div className="absolute left-[42%] top-[42%] flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-[11px] font-extrabold text-white">
              {candidates[0]?.name.split(' ').map((w) => w[0]).join('').slice(0, 2) ?? 'RS'}
            </div>
            <div className="absolute left-[56%] top-[58%] text-2xl">📍</div>
          </div>

          {/* Candidates */}
          {!job ? (
            <p className="text-sm text-muted">Select a job from the queue.</p>
          ) : candidates.length === 0 ? (
            <p className="text-sm text-muted">No engineers in range — widen radius or assign later.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {candidates.map((c, i) => {
                const score = Math.max(40, Math.min(99, Math.round((5 - c.score) * 20)));
                const eta = Math.max(4, Math.round(c.distanceKm * 4));
                return (
                  <div key={c.id ?? i} className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-surface p-3.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-primary text-xs font-bold text-white">{i + 1}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                        {c.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-ink">{c.name}</span>
                          {i === 0 && <span className="rounded bg-signal/10 px-2 py-0.5 text-[11px] font-bold text-signal">GOLD</span>}
                        </div>
                        <div className="mt-1 flex gap-2">
                          {c.skills.slice(0, 2).map((s) => (
                            <span key={s} className="rounded bg-surface-alt px-2 py-0.5 text-[11px] font-bold capitalize text-muted">{s}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-[12px]">
                        <span className="font-semibold text-signal">★ {c.rating}</span>
                        <span className="text-accent">{c.distanceKm}km</span>
                        <span className="text-muted">{eta}min</span>
                        <div className="flex flex-col items-end">
                          <span className="bg-gradient-to-r from-primary to-purple bg-clip-text font-display text-base font-extrabold text-transparent">{score}</span>
                          <span className="text-[10px] font-bold uppercase text-muted">Score</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => assign(job.id)} className="rounded-md bg-gradient-to-r from-primary to-purple px-4 py-2 text-[13px] font-semibold text-white">Assign</button>
                        <button className="rounded-md border border-primary px-4 py-2 text-[13px] font-semibold text-primary">Offer</button>
                      </div>
                    </div>
                    {i === 0 && (
                      <div className="flex flex-col gap-2 pl-[52px] pr-3.5">
                        <span className="text-[12px] font-semibold text-signal">Offer sent to {c.name.split(' ')[0]} — 38s remaining</span>
                        <div className="h-1 w-full overflow-hidden rounded-full bg-signal/15">
                          <div className="h-full w-2/3 bg-signal" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, valueClass }: { label: string; value: string; sub: string; valueClass?: string }) {
  return (
    <div className="flex h-[140px] flex-col justify-between rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</span>
        <span className={'font-display text-[28px] font-bold leading-none ' + (valueClass ?? 'text-ink')}>{value}</span>
      </div>
      <span className="text-[13px] text-muted">{sub}</span>
    </div>
  );
}
