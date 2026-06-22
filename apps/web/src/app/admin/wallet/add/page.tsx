'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/**
 * Wallet · Add Funds / Discount (Figma 176-3027). Presentational editor — no
 * wallet API exists yet, so the form is local state. New balance and summary
 * update live from the entered amount; wire to mutations when the wallet API
 * lands. Reached from the Wallet page's "Add Funds" / "Add Discount" actions.
 */

const TYPES = [
  { key: 'funds', icon: '👛', title: 'Add Funds', sub: 'Customer deposits money' },
  { key: 'promo', icon: '🎁', title: 'Promo Credit', sub: 'Free credits for offers' },
  { key: 'referral', icon: '🧑‍🤝‍🧑', title: 'Referral', sub: 'Earned via referral' },
];

const QUICK = [500, 1000, 2000, 5000];

const ACTIVITY = [
  { label: 'Added by admin', when: 'Jun 18, 3:45 PM', amount: '+₹3,600', pos: true },
  { label: 'Used for booking JOB-0842', when: 'Jun 15', amount: '-₹1,200', pos: false },
  { label: 'Promotional credit added', when: 'Jun 10', amount: '+₹5,000', pos: true },
  { label: 'Used for booking JOB-0836', when: 'Jun 5', amount: '-₹2,400', pos: false },
  { label: 'Referral bonus', when: 'May 28', amount: '+₹3,600', pos: true },
];

const CURRENT_BALANCE = 8400;

export default function WalletAddPage() {
  const [recipient, setRecipient] = React.useState<'customer' | 'engineer'>('customer');
  const [type, setType] = React.useState('funds');
  const [amount, setAmount] = React.useState(5000);
  const [neverExpires, setNeverExpires] = React.useState(true);
  const [notify, setNotify] = React.useState(true);
  const [withVoucher, setWithVoucher] = React.useState(true);

  const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  const newBalance = CURRENT_BALANCE + (Number.isFinite(amount) ? amount : 0);
  const typeLabel = TYPES.find((t) => t.key === type)?.title ?? 'Add Funds';

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb + primary action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display text-xl font-bold">
          <Link href="/admin/wallet" className="text-muted hover:text-ink">Wallet</Link>
          <span className="text-muted">›</span>
          <span className="text-ink">Add Funds / Discount</span>
        </div>
        <button className="rounded-lg bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg">
          Confirm &amp; Apply
        </button>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Left column — form */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Who receives this? */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-ink">Who receives this?</h2>
            <div className="flex w-fit gap-1 rounded-full bg-bg p-1">
              {(['customer', 'engineer'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRecipient(r)}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-medium transition-colors',
                    recipient === r ? 'bg-gradient-to-r from-primary to-purple text-bg' : 'text-muted hover:text-ink',
                  )}
                >
                  {r === 'customer' ? 'Customer Wallet' : 'Engineer Wallet'}
                </button>
              ))}
            </div>
            <input
              placeholder={`Search ${recipient} by name or company...`}
              className="h-[52px] w-full rounded-lg border border-line bg-bg px-4 text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-lg border border-primary bg-bg py-1.5 pl-3 pr-2 text-[13px] font-medium text-primary">
                Nexus Tech Pvt Ltd
                <button className="text-primary/70 hover:text-primary" aria-label="Clear">✕</button>
              </span>
              <span className="text-[13px] font-medium text-muted">Current balance: {inr(CURRENT_BALANCE)}</span>
            </div>
          </section>

          {/* Type */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-ink">Type</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {TYPES.map((t) => {
                const active = type === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setType(t.key)}
                    className={cn(
                      'flex h-20 items-center gap-3 rounded-xl border p-3 text-left transition-colors',
                      active ? 'border-2 border-primary bg-bg' : 'border border-line bg-surface hover:border-primary/50',
                    )}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-lg">{t.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-ink">{t.title}</span>
                      <span className="block truncate text-xs text-muted">{t.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Amount */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Amount *</span>
            <div className="flex h-[60px] items-center gap-3 rounded-lg bg-bg px-5">
              <span className="font-mono text-xl font-bold text-primary">₹</span>
              <input
                inputMode="numeric"
                value={amount ? amount.toLocaleString('en-IN') : ''}
                onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, '')))}
                className="w-full bg-transparent font-mono text-xl font-bold text-ink outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK.map((q) => {
                const active = amount === q;
                return (
                  <button
                    key={q}
                    onClick={() => setAmount(q)}
                    className={cn(
                      'rounded-full border border-line px-4 py-2 text-[13px] font-semibold transition-colors',
                      active ? 'bg-gradient-to-r from-primary to-purple text-bg' : 'bg-surface text-muted hover:text-ink',
                    )}
                  >
                    +{inr(q)}
                  </button>
                );
              })}
              <button className="rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-semibold text-muted hover:text-ink">
                Custom
              </button>
            </div>
            <div className="flex items-center justify-between border-b border-line py-3">
              <span className="text-sm font-medium text-ink">Expiry of Funds</span>
              <div className="flex items-center gap-3">
                <span className={cn('text-[13px] font-medium', neverExpires ? 'text-success' : 'text-muted')}>
                  {neverExpires ? 'Never expires' : 'Set expiry'}
                </span>
                <Switch checked={neverExpires} onCheckedChange={setNeverExpires} aria-label="Never expires" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-muted">Admin Notes (internal)</span>
              <textarea
                rows={3}
                placeholder="Promotional credit for Q2 partnership agreement..."
                className="resize-none rounded-lg bg-bg p-4 text-[13px] text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="size-[18px] accent-primary" />
              <span className="text-[13px] font-medium text-ink">Notify customer via email</span>
            </label>
          </section>

          {/* Also create a discount voucher? */}
          <section className="flex flex-col gap-4 rounded-2xl border border-signal bg-bg p-4">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-[15px] font-bold text-ink">⚡ Also create a discount voucher?</span>
              <input type="checkbox" checked={withVoucher} onChange={(e) => setWithVoucher(e.target.checked)} className="size-[18px] accent-signal" />
            </label>
            {withVoucher ? (
              <div className="flex flex-wrap gap-3">
                <div className="flex min-w-[160px] flex-1 flex-col gap-1">
                  <span className="text-[11px] font-semibold text-muted">Voucher Code</span>
                  <input
                    defaultValue="NEXUS-Q2"
                    className="h-10 rounded-md border border-signal bg-surface px-3 font-mono text-[13px] font-bold text-ink outline-none"
                  />
                </div>
                <div className="flex w-[100px] flex-col gap-1">
                  <span className="text-[11px] font-semibold text-muted">Discount</span>
                  <input
                    defaultValue="15%"
                    className="h-10 rounded-md border border-signal bg-surface px-3 text-[13px] font-bold text-ink outline-none"
                  />
                </div>
                <div className="flex min-w-[160px] flex-1 flex-col gap-1">
                  <span className="text-[11px] font-semibold text-muted">Expiry</span>
                  <input
                    placeholder="Select date..."
                    className="h-10 rounded-md border border-signal bg-surface px-3 text-[13px] text-ink placeholder:text-muted outline-none"
                  />
                </div>
              </div>
            ) : null}
          </section>
        </div>

        {/* Right column — summary */}
        <div className="flex w-full flex-col gap-6 xl:w-[420px] xl:shrink-0">
          <section className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-ink">Transaction Summary</h2>
            <div className="flex flex-col gap-4">
              <SummaryRow label="Recipient" value="Nexus Tech Pvt Ltd" />
              <SummaryRow label="Type" value={typeLabel} />
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-muted">Amount</span>
                <span className="font-display text-2xl font-bold text-primary">{inr(amount || 0)}</span>
              </div>
              <SummaryRow label="Current Balance" value={inr(CURRENT_BALANCE)} />
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-muted">New Balance</span>
                <span className="font-display text-2xl font-bold text-success">{inr(newBalance)}</span>
              </div>
              <SummaryRow label="Expiry" value={neverExpires ? 'Never expires' : 'Custom date'} />
              {withVoucher ? <SummaryRow label="Voucher" value="NEXUS-Q2 · 15% off" /> : null}
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex flex-col gap-3">
              <button className="flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-purple text-base font-bold text-bg hover:opacity-90">
                Confirm &amp; Apply Credits
              </button>
              <button className="flex h-12 items-center justify-center rounded-xl text-sm font-medium text-muted hover:text-ink">
                Save as Draft
              </button>
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Recent Wallet Activity — Nexus Tech</h3>
            <div className="flex flex-col">
              {ACTIVITY.map((a, i) => (
                <div key={i} className="flex h-11 items-center justify-between border-b border-line/60 last:border-0">
                  <div>
                    <div className="text-[13px] font-semibold text-ink">{a.label}</div>
                    <div className="text-[11px] text-muted">{a.when}</div>
                  </div>
                  <span className={cn('font-mono text-[13px] font-bold', a.pos ? 'text-success' : 'text-danger')}>{a.amount}</span>
                </div>
              ))}
            </div>
            <button className="w-fit text-[13px] font-semibold text-primary hover:underline">View full history →</button>
          </section>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] font-medium text-muted">{label}</span>
      <span className="text-sm font-bold text-ink">{value}</span>
    </div>
  );
}
