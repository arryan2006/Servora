'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/**
 * Wallet Management (Figma 176-2789). Presentational screen — there is no wallet
 * data layer in the backend yet, so this mirrors the audit-logs approach with
 * static sample rows matching the design. Wire to real hooks when the wallet
 * API lands.
 */

const KPIS = [
  { label: 'Total Customer Wallet Balance', value: '₹2,84,500', sub: '2,847 customers', tone: 'text-primary' },
  { label: 'Total Engineer Wallet Balance', value: '₹1,24,800', sub: '147 engineers pending', tone: 'text-success' },
  { label: 'Discounts Issued (MTD)', value: '₹48,200', sub: '384 coupons used', tone: 'text-signal' },
  { label: 'Active Wallet Vouchers', value: '12', sub: '₹32,400 total value', tone: 'text-danger' },
];

const CUSTOMER_WALLETS = [
  { company: 'Nexus Tech Pvt Ltd', balance: '₹8,486', added: '₹12,000', used: '₹3,600', activity: '2 days ago' },
  { company: 'BlueWave Systems', balance: '₹2,100', added: '₹5,000', used: '₹2,900', activity: '5 days ago' },
  { company: 'StartStack Inc', balance: '₹1,750', added: '₹3,000', used: '₹1,250', activity: '1 week ago' },
  { company: 'TechHub Solutions', balance: '₹588', added: '₹1,000', used: '₹500', activity: '2 weeks ago' },
  { company: 'DataFlow Ltd', balance: '₹3,200', added: '₹4,000', used: '₹800', activity: 'Yesterday' },
];

const ENGINEER_WALLETS = [
  { name: 'Rahul S.', tier: 'Gold', detail: 'Pending ₹1,840 · Available ₹6,248' },
  { name: 'Priya K.', tier: 'Silver', detail: 'Pending ₹3,600 · Available ₹12,400' },
  { name: 'Aditya M.', tier: 'Bronze', detail: 'Pending ₹2,100 · Available ₹4,800' },
  { name: 'Sunita R.', tier: 'Platinum', detail: 'Pending ₹0 · Available ₹28,600' },
  { name: 'Vikram P.', tier: 'Silver', detail: 'Pending ₹1,200 · Available ₹9,100' },
];

const VOUCHERS = [
  { code: 'NEWBIZ500', reward: 'Flat ₹500', meta: 'All new customers · 24/50 used · Expires Jun 30', live: true },
  { code: 'TECH25', reward: '25% off', meta: 'Cloud & Security · 8/100 used · Jul 31', live: true },
  { code: 'ADMIN100', reward: 'Flat ₹100', meta: 'Admin-assigned only · 4/∞ used · No expiry', live: true },
];

export default function WalletPage() {
  const [vouchers, setVouchers] = React.useState(VOUCHERS);
  const toggleVoucher = (i: number) =>
    setVouchers((v) => v.map((x, idx) => (idx === i ? { ...x, live: !x.live } : x)));

  return (
    <div className="flex flex-col gap-6">
      {/* KPI row */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <div key={k.label} className="flex h-[140px] flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-muted">{k.label}</span>
              <span className={cn('font-display text-[28px] font-bold leading-tight', k.tone)}>{k.value}</span>
            </div>
            <span className="text-sm font-medium text-muted">{k.sub}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Customer Wallets */}
        <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-ink">Customer Wallets</h2>
            <span className="font-mono text-[13px] font-bold text-primary">₹2,84,568 total</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-[200px] items-center rounded-lg border border-line bg-surface-alt px-3">
              <input
                placeholder="Search customers..."
                className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted outline-none"
              />
            </div>
            <Link href="/admin/wallet/add" className="flex h-10 items-center rounded-full bg-gradient-to-r from-primary to-purple px-4 text-[13px] font-semibold text-white">
              + Add Funds
            </Link>
            <Link href="/admin/wallet/add" className="flex h-10 items-center rounded-full bg-signal px-4 text-[13px] font-semibold text-bg">
              + Add Discount
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-line text-[10px] font-bold uppercase tracking-wide text-muted">
                  <th className="py-2.5 pr-3 font-bold">Company</th>
                  <th className="py-2.5 pr-3 font-bold">Balance</th>
                  <th className="py-2.5 pr-3 font-bold">Added</th>
                  <th className="py-2.5 pr-3 font-bold">Used</th>
                  <th className="py-2.5 pr-3 font-bold">Last Activity</th>
                  <th className="py-2.5 pr-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {CUSTOMER_WALLETS.map((c) => (
                  <tr key={c.company} className="h-[52px] border-b border-line/60 last:border-0">
                    <td className="pr-3 text-sm font-semibold text-ink">{c.company}</td>
                    <td className="pr-3 font-mono text-[13px] font-bold text-ink">{c.balance}</td>
                    <td className="pr-3 font-mono text-xs text-muted">{c.added}</td>
                    <td className="pr-3 text-xs text-muted">{c.used}</td>
                    <td className="pr-3 text-xs text-muted">{c.activity}</td>
                    <td className="pr-3">
                      <div className="flex items-center justify-end gap-3 text-[13px] font-semibold">
                        <Link href="/admin/wallet/add" className="text-primary hover:underline">Add Funds</Link>
                        <button className="text-muted hover:text-ink">History</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-auto flex items-center justify-between pt-2 text-xs">
            <span className="font-medium text-muted">1–7 of 2,847</span>
            <div className="flex items-center gap-3 font-semibold">
              <button className="text-muted hover:text-ink">← Prev</button>
              <button className="text-primary hover:underline">Next →</button>
            </div>
          </div>
        </section>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Engineer Wallets */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Engineer Wallets</h2>
              <span className="font-mono text-[13px] font-bold text-signal">₹1,24,888 pending</span>
            </div>
            <div className="flex flex-col">
              {ENGINEER_WALLETS.map((e) => (
                <div key={e.name} className="flex h-[52px] items-center gap-3 border-b border-line/60 last:border-0">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                    {e.name.slice(0, 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-ink">{e.name}</span>
                      <span className="rounded bg-bg px-1.5 py-px text-[10px] font-bold text-primary">{e.tier}</span>
                    </div>
                    <p className="text-xs text-muted">{e.detail}</p>
                  </div>
                  <button className="shrink-0 text-[13px] font-semibold text-primary hover:underline">Payout</button>
                </div>
              ))}
            </div>
            <button className="w-fit text-[13px] font-semibold text-primary hover:underline">View all engineers →</button>
          </section>

          {/* Active Discount Vouchers */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink">Active Discount Vouchers</h2>
              <Link href="/admin/wallet/voucher" className="rounded-lg bg-gradient-to-r from-primary to-purple px-3 py-2 text-[13px] font-semibold text-bg">
                + Create Voucher
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {vouchers.map((v, i) => (
                <div key={v.code} className="flex h-[72px] items-center gap-3 rounded-xl bg-bg p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[13px] font-bold">
                      <span className="font-mono text-ink">{v.code}</span>
                      <span className="text-success">{v.reward}</span>
                    </div>
                    <p className="text-xs text-muted">{v.meta}</p>
                  </div>
                  <Switch checked={v.live} onCheckedChange={() => toggleVoucher(i)} aria-label={`Toggle ${v.code}`} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
