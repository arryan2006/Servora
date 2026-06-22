'use client';

import * as React from 'react';
import Link from 'next/link';

import { Card, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useIncentives } from '@/features/admin/queries2';
import type { IncentiveProgram, Tier } from '@/lib/admin-data2';
import { formatINR } from '@/lib/utils';

const TIER_DOT: Record<string, string> = {
  Bronze: 'bg-[#cd7f32]',
  Silver: 'bg-muted',
  Gold: 'bg-signal',
  Platinum: 'bg-purple',
};

export default function IncentivesPage() {
  const { data, isLoading } = useIncentives();
  const [programs, setPrograms] = React.useState<IncentiveProgram[]>([]);
  React.useEffect(() => {
    if (data) setPrograms(data.programs);
  }, [data]);

  if (isLoading || !data) return <p className="text-muted">Loading…</p>;
  const toggle = (id: string) => setPrograms((p) => p.map((x) => (x.id === id ? { ...x, live: !x.live } : x)));
  const remove = (id: string) => setPrograms((p) => p.filter((x) => x.id !== id));

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-ink">Incentive Programs &amp; Tiers</h2>
        <Link href="/admin/incentives/new" className="flex h-11 items-center rounded-full bg-gradient-to-r from-primary to-purple px-4 font-display text-[13px] font-bold text-white">
          + Add Incentive
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid gap-6 sm:grid-cols-3">
        <Kpi label="Bonuses paid this month" value={formatINR(data.kpis.bonusesPaid)} bar="bg-success" />
        <Kpi label="Jobs/engineer lift" value={data.kpis.jobsLift} bar="bg-primary" />
        <Kpi label="Active quests" value={String(data.kpis.activeQuests)} bar="bg-signal" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Programs table */}
        <Card className="overflow-hidden p-0">
          <div className="p-5">
            <CardTitle>Incentive programs</CardTitle>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-line text-left text-[11px] font-bold uppercase tracking-wide text-muted">
                  <th className="px-5 py-3 font-bold">Program name</th>
                  <th className="px-5 py-3 font-bold">Type</th>
                  <th className="px-5 py-3 font-bold">Reward</th>
                  <th className="px-5 py-3 font-bold">Live</th>
                  <th className="px-5 py-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((p) => (
                  <tr key={p.id} className="border-b border-line/60 last:border-0">
                    <td className="px-5 py-4 font-semibold text-ink">{p.name}</td>
                    <td className="px-5 py-4 capitalize text-ink">{p.type}</td>
                    <td className="px-5 py-4 font-mono text-[13px] text-success">{p.reward}</td>
                    <td className="px-5 py-4">
                      <Switch checked={p.live} onCheckedChange={() => toggle(p.id)} aria-label={`Toggle ${p.name}`} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-[13px] font-bold">
                        <button className="text-primary hover:underline">Edit</button>
                        <span className="text-muted/60">·</span>
                        <button onClick={() => remove(p.id)} className="text-danger hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Engineer tiers */}
        <div className="flex flex-col gap-5">
          <CardTitle>Engineer tiers</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.tiers.map((tier) => (
              <TierCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </div>

      {/* Recent bonus payouts */}
      <Card className="overflow-hidden p-0">
        <div className="p-5">
          <CardTitle>Recent bonus payouts</CardTitle>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-line text-left text-[11px] font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-bold">Engineer</th>
                <th className="px-5 py-3 font-bold">Bonus</th>
                <th className="px-5 py-3 font-bold">Reason</th>
                <th className="px-5 py-3 font-bold">When</th>
              </tr>
            </thead>
            <tbody>
              {data.recentBonuses.map((b, i) => (
                <tr key={i} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-3 font-medium text-ink">{b.engineer}</td>
                  <td className="px-5 py-3 font-mono text-[13px] font-bold text-success">+{formatINR(b.amount)}</td>
                  <td className="px-5 py-3 text-ink">{b.program}</td>
                  <td className="px-5 py-3 text-xs text-muted">{b.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Kpi({ label, value, bar }: { label: string; value: string; bar: string }) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</div>
      <div className="flex items-end justify-between">
        <div className="font-display text-3xl font-bold text-ink">{value}</div>
        <div className={`h-1 w-10 rounded-full ${bar}`} />
      </div>
    </Card>
  );
}

function TierCard({ tier }: { tier: Tier }) {
  const isPlatinum = /platinum/i.test(tier.name);
  return (
    <Card className="flex flex-col gap-3 rounded-xl p-5">
      <div className="flex items-center gap-2">
        <span className={`size-3 rounded-full ${TIER_DOT[tier.name] ?? 'bg-muted'}`} />
        <span className="text-sm font-bold text-ink">{tier.name}</span>
      </div>
      <div className="font-display text-[28px] font-bold leading-none text-primary">{tier.commission}%</div>
      <div className="text-xs text-muted">{tier.requirement}</div>
      {isPlatinum && (
        <span className="inline-flex w-fit items-center rounded-full bg-purple-soft px-2.5 py-1 text-xs font-bold text-purple">
          Priority dispatch
        </span>
      )}
    </Card>
  );
}
