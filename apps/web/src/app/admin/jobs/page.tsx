'use client';

import * as React from 'react';

import { useJobs } from '@/features/admin/queries';
import type { Job } from '@/lib/admin-data';
import { cn, formatINR } from '@/lib/utils';

const FILTERS = ['All', 'Active', 'Pending Quote', 'Completed', 'Disputed', 'Cancelled'] as const;
type Filter = (typeof FILTERS)[number];

const ACTIVE_STATUSES = ['active', 'confirmed', 'awaiting_payment'];

function matchesFilter(j: Job, f: Filter): boolean {
  switch (f) {
    case 'All':
      return true;
    case 'Active':
      return ACTIVE_STATUSES.includes(j.status);
    case 'Pending Quote':
      return j.status === 'quote';
    case 'Completed':
      return j.status === 'completed';
    case 'Disputed':
      return (j.status as string) === 'disputed';
    case 'Cancelled':
      return (j.status as string) === 'cancelled';
  }
}

// Status pill — label + tinted classes, matching the Figma states.
function statusPill(j: Job): { label: string; cls: string } {
  if (j.engineer === null && ACTIVE_STATUSES.includes(j.status)) {
    return { label: 'Unassigned', cls: 'bg-muted/10 text-muted' };
  }
  switch (j.status) {
    case 'quote':
      return { label: 'Quote', cls: 'bg-accent/10 text-accent' };
    case 'confirmed':
      return { label: 'Confirmed', cls: 'bg-primary/10 text-primary' };
    case 'active':
      return { label: 'Progress', cls: 'bg-signal/10 text-signal' };
    case 'awaiting_payment':
      return { label: 'Payment', cls: 'bg-signal/10 text-signal' };
    case 'completed':
      return { label: 'Completed', cls: 'bg-success/10 text-success' };
    default:
      return { label: j.status, cls: 'bg-muted/10 text-muted' };
  }
}

// Row action verb + color, derived from the job.
function actionFor(j: Job): { label: string; cls: string } {
  if (j.status === 'quote') return { label: 'Send Quote', cls: 'text-signal' };
  if (j.status === 'completed') return { label: 'Invoice', cls: 'text-primary' };
  if (j.engineer === null) return { label: 'Assign', cls: 'text-primary' };
  return { label: 'View', cls: 'text-primary' };
}

export default function JobsPage() {
  const { data = [], isLoading } = useJobs();
  const [filter, setFilter] = React.useState<Filter>('All');
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const rows = data.filter((j) => matchesFilter(j, filter));
  const counts = Object.fromEntries(FILTERS.map((f) => [f, data.filter((j) => matchesFilter(j, f)).length])) as Record<Filter, number>;
  const selected = data.find((j) => j.id === selectedId) ?? null;

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar: filter pills + date/search */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-4 py-2 text-[13px] font-bold transition-colors',
                filter === f
                  ? 'bg-gradient-to-r from-primary to-purple text-bg'
                  : 'border border-line bg-surface font-semibold text-muted hover:text-ink',
              )}
            >
              {f} ({counts[f]})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-[13px] text-muted">
            <span>📅</span> Jun 01 – Jun 30
          </button>
          <div className="flex w-[280px] items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-[13px] text-muted">
            <span>🔍</span> Search jobs…
          </div>
        </div>
      </div>

      {/* Jobs table */}
      {isLoading ? (
        <p className="text-muted">Loading…</p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="bg-surface-alt text-xs font-bold uppercase tracking-wide text-muted">
                  <th className="px-5 py-3 font-bold">Job ID</th>
                  <th className="px-5 py-3 font-bold">Service</th>
                  <th className="px-5 py-3 font-bold">Customer</th>
                  <th className="px-5 py-3 font-bold">Engineer</th>
                  <th className="px-5 py-3 font-bold">Amount</th>
                  <th className="px-5 py-3 font-bold">Status</th>
                  <th className="px-5 py-3 font-bold">Created</th>
                  <th className="px-5 py-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((j) => {
                  const pill = statusPill(j);
                  const act = actionFor(j);
                  return (
                    <tr
                      key={j.id}
                      onClick={() => setSelectedId(j.id)}
                      className={cn(
                        'cursor-pointer border-b border-line/60 transition-colors last:border-0 hover:bg-surface-alt',
                        selectedId === j.id && 'bg-surface-alt',
                      )}
                    >
                      <td className="px-5 py-4 font-mono text-[13px] text-muted">{j.id}</td>
                      <td className="px-5 py-4 font-semibold text-ink">{j.service}</td>
                      <td className="px-5 py-4 text-muted">{j.customer}</td>
                      <td className="px-5 py-4 text-muted">{j.engineer ?? '–'}</td>
                      <td className="px-5 py-4 font-mono font-bold text-primary">{j.amount ? formatINR(j.amount) : '₹?'}</td>
                      <td className="px-5 py-4">
                        <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', pill.cls)}>{pill.label}</span>
                      </td>
                      <td className="px-5 py-4 text-xs text-muted">—</td>
                      <td className="px-5 py-4">
                        <button className={cn('text-sm font-semibold', act.cls)} onClick={(e) => { e.stopPropagation(); setSelectedId(j.id); }}>
                          {act.label}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-10 text-center text-muted">No jobs match this filter.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between p-5">
            <p className="text-[13px] text-muted">1–{rows.length} of {data.length}</p>
            <div className="flex items-center gap-2">
              <button className="rounded-md border border-line px-3 py-1.5 text-[13px] text-muted">← Prev</button>
              {['1', '2', '3', '…', '36'].map((p, i) => (
                <button
                  key={i}
                  className={cn(
                    'flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-[13px] font-semibold',
                    p === '1' ? 'bg-primary text-bg' : 'border border-line bg-surface text-muted',
                  )}
                >
                  {p}
                </button>
              ))}
              <button className="rounded-md border border-line px-3 py-1.5 text-[13px] text-muted">Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Job details drawer */}
      {selected && <JobDrawer job={selected} onClose={() => setSelectedId(null)} />}
    </div>
  );
}

const TIMELINE = ['Booking Confirmed', 'Engineer Assigned', 'In Progress', 'OTP Pending', 'Completed'];

function completedSteps(j: Job): number {
  switch (j.status) {
    case 'quote':
      return 0;
    case 'confirmed':
      return 1;
    case 'active':
      return 2;
    case 'awaiting_payment':
      return 3;
    case 'completed':
      return 5;
    default:
      return 1;
  }
}

function JobDrawer({ job, onClose }: { job: Job; onClose: () => void }) {
  const done = completedSteps(job);
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      <aside className="fixed right-0 top-16 bottom-0 z-50 flex w-full max-w-[480px] flex-col gap-8 overflow-y-auto border-l border-line bg-surface p-8 shadow-[-4px_0px_20px_rgba(0,0,0,0.3)]">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-bold uppercase tracking-wide text-primary">Job Details</p>
            <p className="font-display text-[22px] font-bold text-ink">#{job.id}</p>
            <p className="text-base text-muted">{job.service}</p>
          </div>
          <button onClick={onClose} className="text-xl text-muted hover:text-ink" aria-label="Close">✕</button>
        </div>

        {/* Status timeline */}
        <div className="flex flex-col gap-5">
          <p className="text-[13px] font-bold uppercase tracking-wide text-muted">Status Timeline</p>
          <div className="flex flex-col">
            {TIMELINE.map((step, i) => {
              const isDone = i < done;
              const isActive = i === done;
              const last = i === TIMELINE.length - 1;
              return (
                <div key={step} className="flex gap-4">
                  <div className="flex w-6 flex-col items-center">
                    <div
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold',
                        isDone ? 'bg-success text-white' : isActive ? 'bg-primary text-white' : 'bg-bg text-muted',
                      )}
                    >
                      {isDone ? '✓' : ''}
                    </div>
                    {!last && <div className={cn('h-10 w-0.5', isDone ? 'bg-success' : 'bg-bg')} />}
                  </div>
                  <div className="flex flex-1 items-start justify-between pt-0.5">
                    <span className={cn('text-sm', isActive ? 'font-bold text-ink' : isDone ? 'font-medium text-ink' : 'font-medium text-muted')}>
                      {step}
                    </span>
                    <span className="text-xs text-muted">{isDone || isActive ? '•' : '--:--'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Details card */}
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface-alt p-5">
          <DetailRow label="Service" value={job.service} />
          <DetailRow label="Customer" value={job.customer} />
          <DetailRow label="Engineer" value={job.engineer ?? 'Unassigned'} />
          <DetailRow label="Amount" value={job.amount ? formatINR(job.amount) : '—'} />
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-3">
          <button className="rounded-lg bg-primary py-3.5 text-sm font-bold text-bg">Contact Engineer</button>
          <button className="rounded-lg border border-line py-3.5 text-sm font-semibold text-muted hover:text-ink">Contact Customer</button>
          <button className="py-2 text-sm font-semibold text-danger hover:opacity-80">Cancel Job</button>
        </div>
      </aside>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-xs text-muted">{label}</span>
      <span className="text-right text-[13px] font-semibold text-ink">{value}</span>
    </div>
  );
}
