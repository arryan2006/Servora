'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/**
 * Create Incentive (Figma 290-4). Presentational editor with a live preview +
 * estimated-impact sidebar. No incentive API yet — local state only; wire to a
 * mutation when available. Reached from the Incentives page "+ Add Incentive".
 */

const TYPES = ['Milestone', 'Quest', 'Surge', 'Quality', 'Referral'];
const APPLY = ['All Engineers', 'Gold & Platinum Only', 'Specific Engineers'];

const ACTIVE_PROGRAMS = [
  { name: 'Weekly Quest Milestone', type: 'Milestone', reward: '₹888' },
  { name: 'Peak Surge', type: 'Surge', reward: '+₹288/job' },
  { name: '5-Star Streak', type: 'Quality', reward: '₹588' },
];

export default function NewIncentivePage() {
  const [name, setName] = React.useState('');
  const [type, setType] = React.useState('Milestone');
  const [reward, setReward] = React.useState('500');
  const [unit, setUnit] = React.useState('₹ Fixed');
  const [triggerCount, setTriggerCount] = React.useState('10');
  const [period, setPeriod] = React.useState('This Month');
  const [applyTo, setApplyTo] = React.useState('All Engineers');
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [maxReward, setMaxReward] = React.useState('');
  const [activate, setActivate] = React.useState(true);
  const [notify, setNotify] = React.useState(true);

  const field = 'h-[52px] w-full rounded-xl border border-line bg-surface-alt px-4 text-[15px] text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
  const label = 'text-xs font-bold uppercase tracking-wide text-muted';

  const previewName = name.trim() || 'Weekend Push Bonus';
  const previewReward = unit.includes('Fixed') ? `₹${reward || '0'}` : `${reward || '0'}%`;

  const Pill = ({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={cn(
        'flex h-[38px] flex-1 items-center justify-center rounded-full text-[13px] font-bold transition-colors',
        active ? 'bg-gradient-to-r from-primary to-purple text-white' : 'border border-line bg-surface-alt text-muted hover:text-ink',
      )}
    >
      {children}
    </button>
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px]">
        <Link href="/admin/incentives" className="text-muted hover:text-ink">Incentive Programs</Link>
        <span className="text-muted">›</span>
        <span className="font-medium text-ink">Create Incentive</span>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Form */}
        <section className="flex min-w-0 flex-1 flex-col gap-8 rounded-[20px] border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[22px] font-bold text-ink">Create New Incentive</h1>
            <p className="text-sm text-muted">Define a new reward program for engineers to boost performance and engagement.</p>
          </div>

          {/* Program name */}
          <div className="flex flex-col gap-2">
            <span className={label}>Program Name *</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Weekend Push Bonus" className={`${field} font-mono`} />
          </div>

          {/* Incentive type */}
          <div className="flex flex-col gap-2">
            <span className={label}>Incentive Type *</span>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t) => <Pill key={t} active={type === t} onClick={() => setType(t)}>{t}</Pill>)}
            </div>
          </div>

          {/* Reward value */}
          <div className="flex flex-col gap-2">
            <span className={label}>Reward Value *</span>
            <div className="flex gap-2">
              <div className="flex h-[52px] flex-1 items-center rounded-xl border border-line bg-surface-alt px-4">
                <input value={reward} onChange={(e) => setReward(e.target.value.replace(/\D/g, ''))} className="w-full bg-transparent font-mono text-[15px] text-ink outline-none" />
              </div>
              <select value={unit} onChange={(e) => setUnit(e.target.value)} className="h-[52px] w-[120px] shrink-0 rounded-xl border border-line bg-surface-alt px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-primary">
                <option>₹ Fixed</option>
                <option>% Bonus</option>
                <option>₹ /job</option>
              </select>
            </div>
          </div>

          {/* Trigger condition */}
          <div className="flex flex-col gap-2">
            <span className={label}>Trigger Condition *</span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] text-muted">Engineer must complete</span>
              <input value={triggerCount} onChange={(e) => setTriggerCount(e.target.value.replace(/\D/g, ''))} className="h-[52px] w-[60px] rounded-xl border border-line bg-surface-alt px-4 font-mono text-[15px] text-ink outline-none focus:ring-2 focus:ring-primary" />
              <span className="text-[13px] text-muted">jobs in</span>
              <select value={period} onChange={(e) => setPeriod(e.target.value)} className="h-[52px] w-[140px] rounded-lg border border-line bg-surface-alt px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-primary">
                <option>This Month</option>
                <option>This Week</option>
                <option>This Quarter</option>
              </select>
              <span className="text-[13px] text-muted">to earn reward</span>
            </div>
          </div>

          {/* Apply to */}
          <div className="flex flex-col gap-2">
            <span className={label}>Apply To</span>
            <div className="flex flex-wrap gap-2">
              {APPLY.map((a) => <Pill key={a} active={applyTo === a} onClick={() => setApplyTo(a)}>{a}</Pill>)}
            </div>
          </div>

          {/* Dates */}
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>Start Date *</span>
              <div className="flex h-[52px] items-center gap-2 rounded-xl border border-line bg-surface-alt px-4">
                <span className="text-muted">📅</span>
                <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="w-full bg-transparent text-[15px] text-ink outline-none [color-scheme:dark]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>End Date</span>
              <div className="flex h-[52px] items-center gap-2 rounded-xl border border-line bg-surface-alt px-4">
                <span className="text-muted">📅</span>
                <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} placeholder="No end date (ongoing)" className="w-full bg-transparent text-[15px] text-ink outline-none [color-scheme:dark]" />
              </div>
            </div>
          </div>

          {/* Max reward */}
          <div className="flex flex-col gap-2">
            <span className={label}>Max Reward Per Engineer</span>
            <input value={maxReward} onChange={(e) => setMaxReward(e.target.value.replace(/\D/g, ''))} placeholder="∞ No limit" className={`${field} font-mono`} />
            <span className="text-[11px] text-muted">₹ per engineer per period</span>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-ink">Activate immediately</span>
                <span className="text-xs text-muted">Program starts as soon as created</span>
              </div>
              <Switch checked={activate} onCheckedChange={setActivate} aria-label="Activate immediately" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-ink">Notify Engineers</span>
                <span className="text-xs text-muted">Engineers will receive an in-app notification</span>
              </div>
              <Switch checked={notify} onCheckedChange={setNotify} aria-label="Notify Engineers" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Link href="/admin/incentives" className="flex h-12 flex-1 items-center justify-center rounded-full border border-muted bg-surface-alt text-sm font-bold text-muted hover:text-ink">
              Cancel
            </Link>
            <button className="flex h-12 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple text-sm font-bold text-white hover:opacity-90">
              Create Incentive
            </button>
          </div>
        </section>

        {/* Info sidebar */}
        <aside className="flex w-full flex-col gap-6 xl:w-[420px] xl:shrink-0">
          {/* Program preview */}
          <div className="flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink">Program Preview</h2>
              <span className="text-[11px] text-muted">Updates live</span>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-2xl border-[1.5px] border-dashed border-primary bg-surface-alt px-5 pb-6 pt-8">
              <p className="font-display text-lg font-bold text-ink">⚡ {previewName}</p>
              <span className="rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold text-primary">{type} Program</span>
              <div className="flex flex-col items-center gap-1">
                <p className="font-display text-[40px] font-bold leading-none text-success">{previewReward}</p>
                <p className="text-[13px] text-muted">per engineer reward</p>
              </div>
              <div className="h-px w-full bg-white/[0.08]" />
              <div className="flex flex-col items-center gap-2 text-[13px] text-muted">
                <p>Trigger: {triggerCount || '0'} jobs {period.toLowerCase()}</p>
                <p>Applies to: {applyTo}</p>
                <p>Duration: {end ? `Until ${end}` : 'Ongoing'}</p>
              </div>
              <span className={cn('rounded px-3 py-1 text-[11px] font-bold', activate ? 'bg-bg text-success' : 'bg-bg text-muted')}>
                {activate ? 'ACTIVE' : 'DRAFT'}
              </span>
            </div>
          </div>

          {/* Estimated impact */}
          <div className="flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-5 shadow-card">
            <h2 className="font-display text-base font-bold text-ink">Estimated Impact</h2>
            <div className="flex flex-col gap-3">
              {[
                ['⚡', 'Eligible engineers: ~147'],
                ['📊', 'Est. monthly cost: ₹73,500'],
                ['⭐', 'Expected job uplift: +15-20%'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="text-lg">{icon}</span>
                  <span className="text-[13px] text-muted">{text}</span>
                </div>
              ))}
            </div>
            <div className="h-px w-full bg-white/[0.06]" />
            <h3 className="font-display text-sm font-bold text-ink">Active Incentive Programs</h3>
            <div className="flex flex-col gap-2">
              {ACTIVE_PROGRAMS.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 rounded-[10px] bg-surface-alt p-2.5">
                  <span className="flex-1 text-[13px] font-medium text-ink">{p.name}</span>
                  <span className="rounded bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">{p.type}</span>
                  <span className="w-20 text-right text-[13px] font-bold text-success">{p.reward}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
