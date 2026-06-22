'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/**
 * Create Voucher (Figma 277-4). Presentational editor with a live preview that
 * updates from the form. No voucher API yet — local state only; wire to the
 * coupons mutation when available. Reached from the Wallet page's
 * "+ Create Voucher" action (breadcrumb: Coupons & Discounts › Create Voucher).
 */

const SCOPES = [
  { key: 'all', icon: '✅', label: 'All Services' },
  { key: 'new', icon: '➕', label: 'New Users Only' },
  { key: 'category', icon: '🗂️', label: 'Specific Category' },
  { key: 'customer', icon: '👤', label: 'Specific Customer' },
];

const CATEGORIES = ['Network', 'Cloud', 'Security'];

const SIMILAR = [
  { code: 'FIRST500', reward: 'Flat ₹500', tone: 'text-primary' },
  { code: 'CLOUD15', reward: '15% Off', tone: 'text-purple' },
];

export default function CreateVoucherPage() {
  const [code, setCode] = React.useState('');
  const [discountType, setDiscountType] = React.useState<'percent' | 'flat'>('percent');
  const [value, setValue] = React.useState('15');
  const [minOrder, setMinOrder] = React.useState('');
  const [maxUses, setMaxUses] = React.useState('');
  const [scope, setScope] = React.useState('all');
  const [expiry, setExpiry] = React.useState('');
  const [validDays, setValidDays] = React.useState('');
  const [active, setActive] = React.useState(true);

  const fieldCls = 'h-[52px] w-full rounded-xl bg-surface-alt px-4 text-[15px] text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
  const labelCls = 'text-xs font-bold uppercase tracking-wide text-muted';

  const previewCode = code.trim() || 'SUMMER25';
  const previewReward = discountType === 'percent' ? `${value || '15'}% off your order` : `₹${value || '0'} off your order`;
  const scopeLabel = SCOPES.find((s) => s.key === scope)?.label ?? 'All Services';

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px]">
        <Link href="/admin/coupons" className="text-muted hover:text-ink">Coupons &amp; Discounts</Link>
        <span className="text-muted">›</span>
        <span className="font-medium text-ink">Create Voucher</span>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Form card */}
        <section className="flex min-w-0 flex-1 flex-col gap-8 rounded-[20px] border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[22px] font-bold text-ink">Create New Voucher</h1>
            <p className="text-sm text-muted">Set up discount vouchers for customers. They can apply codes at checkout.</p>
          </div>

          <div className="flex flex-col gap-5">
            {/* Voucher code */}
            <div className="flex flex-col gap-2">
              <span className={labelCls}>Voucher Code *</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                placeholder="e.g. SUMMER25"
                maxLength={12}
                className={`${fieldCls} font-mono`}
              />
              <span className="text-[11px] text-muted">Use uppercase letters and numbers only. 5-12 characters.</span>
            </div>

            {/* Discount type */}
            <div className="flex flex-col gap-3">
              <span className={labelCls}>Discount Type *</span>
              <div className="flex gap-2">
                {([['percent', 'Percentage %'], ['flat', 'Flat Amount ₹']] as const).map(([k, label]) => {
                  const activeType = discountType === k;
                  return (
                    <button
                      key={k}
                      onClick={() => setDiscountType(k)}
                      className={cn(
                        'flex h-11 flex-1 items-center justify-center rounded-full text-sm transition-colors',
                        activeType ? 'bg-gradient-to-r from-primary to-purple font-bold text-white' : 'bg-surface-alt font-medium text-muted hover:text-ink',
                      )}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Discount value */}
            <div className="flex flex-col gap-2">
              <span className={labelCls}>Discount Value *</span>
              <div className="flex h-[52px] items-center gap-2 rounded-xl bg-surface-alt px-4">
                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-transparent font-mono text-[15px] text-ink outline-none"
                />
                <span className="text-sm text-muted">{discountType === 'percent' ? '%' : '₹'}</span>
              </div>
            </div>

            {/* Min order + max uses */}
            <div className="flex gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <span className={labelCls}>Min Order Value (₹)</span>
                <input value={minOrder} onChange={(e) => setMinOrder(e.target.value.replace(/\D/g, ''))} placeholder="0" className={`${fieldCls} font-mono`} />
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <span className={labelCls}>Max Uses</span>
                <input value={maxUses} onChange={(e) => setMaxUses(e.target.value.replace(/\D/g, ''))} placeholder="∞ unlimited" className={`${fieldCls} font-mono`} />
              </div>
            </div>

            {/* Scope */}
            <div className="flex flex-col gap-3">
              <span className={labelCls}>Scope / Applicable To</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SCOPES.map((s) => {
                  const sel = scope === s.key;
                  return (
                    <button
                      key={s.key}
                      onClick={() => setScope(s.key)}
                      className={cn(
                        'flex flex-col gap-2 rounded-xl bg-surface-alt p-3.5 text-left transition-colors',
                        sel ? 'border-2 border-primary' : 'border-2 border-transparent hover:border-primary/40',
                      )}
                    >
                      <span className="text-base">{s.icon}</span>
                      <span className={cn('text-sm', sel ? 'font-semibold text-ink' : 'font-medium text-muted')}>{s.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <span key={c} className="rounded-full bg-surface-alt px-3 py-1.5 text-[13px] font-medium text-muted">{c}</span>
                ))}
                <button className="flex items-center gap-1.5 rounded-full border border-dashed border-[#4b5563] bg-surface-alt px-3 py-1.5 text-[13px] font-medium text-muted hover:text-ink">
                  + Add Category
                </button>
              </div>
            </div>

            {/* Expiry + valid days */}
            <div className="flex gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <span className={labelCls}>Expiry Date</span>
                <div className="flex h-[52px] items-center gap-2 rounded-xl bg-surface-alt px-4">
                  <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full bg-transparent text-[15px] text-ink outline-none [color-scheme:dark]" />
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <span className={labelCls}>Valid For (days)</span>
                <input value={validDays} onChange={(e) => setValidDays(e.target.value.replace(/\D/g, ''))} placeholder="30 days" className={fieldCls} />
                <span className="text-[11px] text-muted">Leave blank for no expiry.</span>
              </div>
            </div>

            {/* Active immediately */}
            <div className="flex items-center justify-between py-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-ink">Active immediately</span>
                <span className="text-xs text-muted">Voucher will be live as soon as created</span>
              </div>
              <Switch checked={active} onCheckedChange={setActive} aria-label="Active immediately" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <button className="flex h-12 flex-1 items-center justify-center rounded-full border border-line bg-surface-alt text-sm font-semibold text-muted hover:text-ink">
              Save as Draft
            </button>
            <button className="flex h-12 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-primary to-purple font-display text-[15px] font-bold text-white hover:opacity-90">
              Create Voucher
            </button>
          </div>
        </section>

        {/* Preview sidebar */}
        <aside className="flex w-full flex-col rounded-[20px] border border-line bg-surface p-5 shadow-card xl:w-[420px] xl:shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-ink">Live Preview</h2>
            <span className="text-xs text-muted">Auto-updates as you type</span>
          </div>

          {/* Coupon ticket */}
          <div className="relative mt-4 flex flex-col items-center gap-5 rounded-2xl border-[1.5px] border-dashed border-primary bg-surface-alt px-6 pb-6 pt-8">
            <span className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-bg" />
            <span className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-bg" />
            <p className="font-mono text-2xl font-extrabold text-primary">{previewCode}</p>
            <div className="flex flex-col items-center gap-1 text-center">
              <p className="font-display text-base font-bold text-ink">{previewReward}</p>
              <p className="text-[13px] text-muted">Applicable to: {scopeLabel}</p>
            </div>
            <div className="flex w-full items-center gap-3 py-3">
              <div className="h-px flex-1 bg-white/10" />
              <div className="flex gap-2 text-xs text-muted">
                <span>Min order: ₹{minOrder || '0'}</span>
                <span>•</span>
                <span>Max uses: {maxUses || '∞'}</span>
              </div>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <p className="text-xs text-muted">Expires: {expiry || 'No expiry'}</p>
            {active ? (
              <span className="rounded bg-success px-3 py-1 text-[11px] font-extrabold text-bg">ACTIVE</span>
            ) : (
              <span className="rounded bg-muted/20 px-3 py-1 text-[11px] font-extrabold text-muted">DRAFT</span>
            )}
          </div>

          {/* How customers use it */}
          <div className="flex flex-col gap-4 pt-6">
            <h3 className="text-[13px] font-bold text-muted">How customers use it</h3>
            {[
              ['🛒', <>Customer adds services to cart</>],
              ['🏷️', <>Applies code <span className="font-bold text-ink">{previewCode}</span> at checkout</>],
              ['✅', <>{discountType === 'percent' ? `${value || '15'}%` : `₹${value || '0'}`} discount auto-deducted from total</>],
            ].map(([icon, text], i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-surface-alt text-sm">{icon as string}</span>
                <span className="text-[13px] text-muted">{text}</span>
              </div>
            ))}
          </div>

          {/* Similar vouchers */}
          <div className="flex flex-col gap-4 pt-8">
            <h3 className="text-xs font-bold text-muted">Similar active vouchers</h3>
            <div className="flex flex-col gap-2">
              {SIMILAR.map((v) => (
                <div key={v.code} className="flex items-center justify-between rounded-lg bg-surface-alt p-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className={cn('font-mono font-bold', v.tone)}>{v.code}</span>
                    <span className="text-muted/60">•</span>
                    <span className="text-muted">{v.reward}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-success" />
                    <span className="text-[11px] text-success">Active</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
