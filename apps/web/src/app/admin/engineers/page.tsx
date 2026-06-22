'use client';

import * as React from 'react';
import Link from 'next/link';

import { useEngineers } from '@/features/admin/queries';
import type { ActiveEngineer, PendingEngineer } from '@/lib/admin-data';
import { cn } from '@/lib/utils';

function tierPill(tier: string): string {
  switch (tier.toLowerCase()) {
    case 'gold':
      return 'bg-signal/10 text-signal';
    case 'platinum':
      return 'bg-purple/10 text-purple';
    case 'bronze':
      return 'bg-[#cd7f32]/10 text-[#cd7f32]';
    default:
      return 'bg-muted/10 text-muted';
  }
}

export default function EngineersPage() {
  const { data } = useEngineers();
  const [pending, setPending] = React.useState<PendingEngineer[]>([]);
  const [active, setActive] = React.useState<ActiveEngineer[]>([]);
  React.useEffect(() => {
    if (data) {
      setPending(data.pending);
      setActive(data.active);
    }
  }, [data]);

  const approve = (e: PendingEngineer) => {
    setPending((p) => p.filter((x) => x.id !== e.id));
    setActive((a) => [
      { id: e.id, name: e.name, skills: e.skills, rating: 0, jobs: 0, tier: 'Bronze', status: 'offline' },
      ...a,
    ]);
  };
  const reject = (id: string) => setPending((p) => p.filter((x) => x.id !== id));

  return (
    <div className="flex flex-col gap-6">
      {/* Pending approval */}
      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg font-bold text-ink">Pending Approval</h2>
          {pending.length > 0 && (
            <span className="rounded-full bg-signal px-2 py-1 text-xs font-semibold text-bg">
              {pending.length} engineer{pending.length === 1 ? '' : 's'}
            </span>
          )}
        </div>

        {pending.length === 0 ? (
          <p className="mt-5 text-sm text-muted">No engineers awaiting approval.</p>
        ) : (
          <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pending.map((e) => {
              const allPassed = e.kyc.aadhaar && e.kyc.pan && e.kyc.bank;
              return (
                <div key={e.id} className="flex flex-col gap-4 rounded-2xl border border-signal bg-surface p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple text-sm font-semibold text-bg">
                      {e.name.trim().charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-display text-base font-bold text-ink">{e.name}</div>
                      <div className="text-xs text-muted">Applied {e.appliedAt}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {e.skills.map((s) => (
                      <span key={s} className="rounded-md border border-line bg-surface-alt px-2 py-1 text-xs font-semibold capitalize text-muted">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    <KycPill label="Aadhaar" ok={e.kyc.aadhaar} />
                    <KycPill label="PAN" ok={e.kyc.pan} />
                    <KycPill label="Bank" ok={e.kyc.bank} />
                  </div>

                  <div className="mt-auto flex gap-3">
                    <button
                      disabled={!allPassed}
                      onClick={() => approve(e)}
                      className="h-9 flex-1 rounded-full bg-gradient-to-r from-primary to-purple text-xs font-semibold text-bg disabled:opacity-40"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => reject(e.id)}
                      className="h-9 flex-1 rounded-full border border-danger text-xs font-semibold text-danger hover:bg-danger/10"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Active engineers */}
      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex w-[280px] items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm text-muted">
            <span>🔍</span> Search engineer…
          </div>
          {['Tier', 'Skills', 'Status'].map((f) => (
            <button key={f} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2.5 text-sm text-ink">
              {f} <span className="text-muted">▾</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[10px] font-bold uppercase tracking-wide text-muted">
                <th className="py-3 pr-4 font-bold">Name</th>
                <th className="py-3 pr-4 font-bold">Skills</th>
                <th className="py-3 pr-4 font-bold">Rating</th>
                <th className="py-3 pr-4 font-bold">Jobs Done</th>
                <th className="py-3 pr-4 font-bold">Tier</th>
                <th className="py-3 pr-4 font-bold">Availability</th>
                <th className="py-3 pr-4 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {active.map((e) => {
                const online = e.status === 'online';
                return (
                  <tr key={e.id} className="border-b border-line/60 last:border-0">
                    <td className="py-4 pr-4 font-semibold text-ink">{e.name}</td>
                    <td className="py-4 pr-4 capitalize text-muted">{e.skills.join(', ')}</td>
                    <td className="py-4 pr-4 font-medium text-primary">{e.rating ? `★${e.rating}` : '—'}</td>
                    <td className="py-4 pr-4 font-mono text-[13px] text-ink">{e.jobs}</td>
                    <td className="py-4 pr-4">
                      <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize', tierPill(e.tier))}>
                        {e.tier}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="flex items-center gap-2">
                        <span className={cn('h-2 w-2 rounded-full', online ? 'bg-success' : 'bg-muted')} />
                        <span className="text-ink">{online ? 'Online' : 'Offline'}</span>
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex justify-end gap-3 text-xs font-semibold">
                        <Link href="/admin/engineers/edit" className="text-primary">Edit</Link>
                        <Link href="/admin/engineers/edit" className="text-muted">View</Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-2 flex items-center justify-between pt-4">
          <p className="text-xs text-muted">1–{active.length} of 2,400</p>
          <div className="flex gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted">‹</button>
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted">›</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function KycPill({ label, ok }: { label: string; ok: boolean }) {
  return (
    <span
      className={cn(
        'rounded-full px-2.5 py-1 text-xs font-semibold',
        ok ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger',
      )}
    >
      {label} {ok ? '✓' : '✗'}
    </span>
  );
}
