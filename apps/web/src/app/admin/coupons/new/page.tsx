'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/**
 * Create Coupon (Figma 281-4). Presentational editor with a live preview that
 * updates from the form. Coupon creation is local/mock today — wire to a
 * mutation when the API lands. Reached from the Coupons list "+ Create Coupon".
 */

const SCOPES = [
  { key: 'all', label: 'All Services' },
  { key: 'new', label: 'New Customers Only' },
  { key: 'category', label: 'Specific Category' },
  { key: 'customer', label: 'Specific Customer' },
];

const TIPS = [
  'Set minimum order to protect margins',
  'Use expiry dates to create urgency',
  'Limit per-user uses to prevent abuse',
  'Short codes are easier to remember',
];

const EXISTING = [
  { code: 'FIRST500', reward: '₹500 flat', scope: 'All', tone: 'text-primary' },
  { code: 'REFER10', reward: '10% off', scope: 'Referral', tone: 'text-signal' },
  { code: 'CLOUD15', reward: '15% off', scope: 'Cloud', tone: 'text-primary' },
];

export default function NewCouponPage() {
  const [code, setCode] = React.useState('');
  const [discountType, setDiscountType] = React.useState<'percent' | 'flat'>('percent');
  const [value, setValue] = React.useState('20');
  const [minOrder, setMinOrder] = React.useState('');
  const [maxUses, setMaxUses] = React.useState('');
  const [scope, setScope] = React.useState('all');
  const [categories, setCategories] = React.useState<string[]>(['Network', 'Cloud', 'Security']);
  const [expiry, setExpiry] = React.useState('');
  const [perUser, setPerUser] = React.useState('1');
  const [activate, setActivate] = React.useState(true);
  const [firstTime, setFirstTime] = React.useState(false);

  const autoGenerate = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let c = '';
    for (let i = 0; i < 8; i += 1) c += chars[Math.floor(Math.random() * chars.length)];
    setCode(c);
  };
  const removeCat = (c: string) => setCategories((list) => list.filter((x) => x !== c));

  const field = 'h-[52px] w-full rounded-xl border border-line bg-surface-alt px-4 text-[15px] text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
  const label = 'text-xs font-bold uppercase tracking-wide text-muted';

  const previewCode = code.trim() || 'SUMMER25';
  const previewReward = discountType === 'percent' ? `${value || '0'}% OFF` : `₹${value || '0'} OFF`;
  const scopeLabel = SCOPES.find((s) => s.key === scope)?.label ?? 'All Services';

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px]">
        <Link href="/admin/coupons" className="text-muted hover:text-ink">Coupons &amp; Discounts</Link>
        <span className="text-muted">›</span>
        <span className="font-medium text-ink">Create Coupon</span>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Form */}
        <section className="flex min-w-0 flex-1 flex-col gap-8 rounded-[20px] border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[22px] font-bold text-ink">Create New Coupon</h1>
            <p className="text-sm text-muted">Generate coupon codes for promotional campaigns, referrals, or special discounts.</p>
          </div>

          {/* Code */}
          <div className="flex flex-col gap-2">
            <span className={label}>Coupon Code *</span>
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                placeholder="e.g. SUMMER25"
                maxLength={12}
                className={`${field} flex-1 font-mono`}
              />
              <button onClick={autoGenerate} className="h-11 shrink-0 self-center rounded-full border border-line bg-surface-alt px-4 text-[13px] font-semibold text-muted hover:text-ink">
                Auto-generate
              </button>
            </div>
            <span className="text-[11px] text-muted">Uppercase letters and numbers, 5–12 chars.</span>
          </div>

          {/* Discount type */}
          <div className="flex flex-col gap-3">
            <span className={label}>Discount Type *</span>
            <div className="flex gap-2">
              {([['percent', 'Percentage %'], ['flat', 'Flat Amount ₹']] as const).map(([k, l]) => {
                const active = discountType === k;
                return (
                  <button
                    key={k}
                    onClick={() => setDiscountType(k)}
                    className={cn(
                      'flex h-11 flex-1 items-center justify-center rounded-full text-sm transition-colors',
                      active ? 'bg-gradient-to-r from-primary to-purple font-bold text-white' : 'border border-line bg-surface-alt font-medium text-muted hover:text-ink',
                    )}
                  >
                    {l}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Value */}
          <div className="flex flex-col gap-2">
            <span className={label}>Discount Value *</span>
            <div className="flex h-[52px] items-center gap-2 rounded-xl border border-line bg-surface-alt px-4">
              <input value={value} onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))} className="w-full bg-transparent font-mono text-[15px] text-ink outline-none" />
              <span className="text-sm text-muted">{discountType === 'percent' ? '%' : '₹'}</span>
            </div>
          </div>

          {/* Min order + max uses */}
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>Minimum Order Value (₹)</span>
              <input value={minOrder} onChange={(e) => setMinOrder(e.target.value.replace(/\D/g, ''))} placeholder="₹ 0" className={field} />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>Maximum Uses</span>
              <input value={maxUses} onChange={(e) => setMaxUses(e.target.value.replace(/\D/g, ''))} placeholder="∞  Unlimited" className={field} />
            </div>
          </div>

          {/* Scope */}
          <div className="flex flex-col gap-3">
            <span className={label}>Scope / Applicable To</span>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((s) => {
                const active = scope === s.key;
                return (
                  <button
                    key={s.key}
                    onClick={() => setScope(s.key)}
                    className={cn(
                      'flex h-[38px] items-center rounded-full px-4 text-[13px] transition-colors',
                      active ? 'bg-gradient-to-r from-primary to-purple font-bold text-white' : 'border border-line bg-surface-alt font-normal text-muted hover:text-ink',
                    )}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service category */}
          <div className="flex flex-col gap-2">
            <span className={label}>Service Category (optional)</span>
            <div className="flex flex-wrap gap-2 rounded-xl bg-surface-alt p-3.5">
              {categories.map((c) => (
                <span key={c} className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-purple px-3 py-1.5 text-[13px] font-semibold text-white">
                  {c}
                  <button onClick={() => removeCat(c)} aria-label={`Remove ${c}`} className="text-white/80 hover:text-white">✕</button>
                </span>
              ))}
              <button className="rounded-full border border-dashed border-[#4b5563] bg-bg px-3 py-1.5 text-[13px] font-semibold text-muted hover:text-ink">+ Add</button>
            </div>
          </div>

          {/* Expiry + per-user */}
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>Expiry Date</span>
              <div className="flex h-[52px] items-center gap-2 rounded-xl border border-line bg-surface-alt px-4">
                <span className="text-muted">📅</span>
                <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full bg-transparent text-[15px] text-ink outline-none [color-scheme:dark]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className={label}>Per User Limit</span>
              <div className="flex h-[52px] items-center gap-2 rounded-xl border border-line bg-surface-alt px-4">
                <input value={perUser} onChange={(e) => setPerUser(e.target.value.replace(/\D/g, ''))} className="w-full bg-transparent text-[15px] text-ink outline-none" />
                <span className="shrink-0 font-mono text-sm text-muted">use per customer</span>
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-ink">Activate immediately</span>
                <span className="text-xs text-muted">Coupon goes live the moment you create it</span>
              </div>
              <Switch checked={activate} onCheckedChange={setActivate} aria-label="Activate immediately" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-ink">First-time customers only</span>
                <span className="text-xs text-muted">Restrict to users making their first booking</span>
              </div>
              <Switch checked={firstTime} onCheckedChange={setFirstTime} aria-label="First-time customers only" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Link href="/admin/coupons" className="flex h-12 flex-1 items-center justify-center rounded-full border border-line bg-surface-alt text-sm font-semibold text-muted hover:text-ink">
              Cancel
            </Link>
            <button className="flex h-12 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple font-display text-[15px] font-bold text-white hover:opacity-90">
              Create Coupon
            </button>
          </div>
        </section>

        {/* Info sidebar */}
        <aside className="flex w-full flex-col gap-6 xl:w-[420px] xl:shrink-0">
          {/* Live preview */}
          <div className="flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Coupon Preview</h2>
              <span className="text-xs text-muted">Updates live</span>
            </div>
            <div className="relative flex flex-col items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-primary bg-surface-alt px-5 pb-6 pt-8">
              <span className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-bg" />
              <span className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-bg" />
              <p className="font-mono text-2xl font-extrabold text-primary">{previewCode}</p>
              <div className="flex flex-col items-center gap-1 text-center">
                <p className="font-display text-[32px] font-bold text-ink">{previewReward}</p>
                <p className="text-[13px] text-muted">On {scopeLabel}</p>
              </div>
              <div className="h-px w-full bg-white/[0.06]" />
              <div className="flex flex-col items-center gap-1.5 text-xs text-muted">
                <p>Min order: ₹{minOrder || '0'}</p>
                <p>Max uses: {maxUses || 'Unlimited'}</p>
                <p>Per customer: {perUser || '1'} use</p>
              </div>
              <p className="text-xs text-muted">Expires: {expiry || 'No expiry'}</p>
              <span className={cn('rounded px-3 py-1 text-[11px] font-extrabold', activate ? 'bg-bg text-success' : 'bg-bg text-muted')}>
                {activate ? 'ACTIVE' : 'DRAFT'}
              </span>
            </div>
          </div>

          {/* Tips + existing */}
          <div className="flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-5 shadow-card">
            <h3 className="text-[15px] font-bold text-ink">Tips for effective coupons</h3>
            <div className="flex flex-col gap-3">
              {TIPS.map((t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-[13px] text-muted">{t}</span>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-bold text-ink">Existing Active Coupons</h3>
            <div className="flex flex-col gap-2">
              {EXISTING.map((c) => (
                <div key={c.code} className="flex items-center gap-1.5 rounded-[10px] bg-surface-alt p-2.5">
                  <span className={cn('w-20 font-mono text-[13px] font-bold', c.tone)}>{c.code}</span>
                  <span className="w-[70px] text-xs text-muted">{c.reward}</span>
                  <span className="flex-1 text-xs text-muted/70">{c.scope}</span>
                  <span className="size-1.5 rounded-full bg-success" />
                  <span className="text-[11px] font-medium text-success">Active</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
