'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { useCoupons } from '@/features/admin/queries2';
import type { Coupon } from '@/lib/admin-data2';
import { cn } from '@/lib/utils';

const fmtExpiry = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function CouponsPage() {
  const { data } = useCoupons();
  const [rows, setRows] = React.useState<Coupon[]>([]);
  const [query, setQuery] = React.useState('');
  const [type, setType] = React.useState('All');
  const [status, setStatus] = React.useState('All');
  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const toggle = (id: string) => setRows((r) => r.map((c) => (c.id === id ? { ...c, live: !c.live } : c)));

  const visible = rows.filter((c) => {
    if (query && !c.code.toLowerCase().includes(query.toLowerCase())) return false;
    if (type === 'Percentage' && c.discountType !== 'percent') return false;
    if (type === 'Flat' && c.discountType !== 'flat') return false;
    if (status === 'Live' && !c.live) return false;
    if (status === 'Paused' && c.live) return false;
    return true;
  });

  const dropdown = 'flex h-11 w-[140px] items-center justify-between rounded-xl border border-line bg-surface-alt px-3.5 text-[13px] text-ink outline-none focus:ring-2 focus:ring-primary';

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex h-14 items-center justify-between">
        <h2 className="font-display text-xl font-bold text-ink">Coupons &amp; Discounts</h2>
        <Link href="/admin/coupons/new" className="flex h-11 items-center rounded-full bg-gradient-to-r from-primary to-purple px-5 text-sm font-bold text-bg">
          + Create Coupon
        </Link>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-11 flex-1 items-center gap-2.5 rounded-xl bg-surface-alt px-3.5">
          <span className="text-muted">🔍</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search coupons..." className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted outline-none" />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)} className={dropdown}>
          <option value="All">Type</option>
          <option value="Percentage">Percentage</option>
          <option value="Flat">Flat</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={dropdown}>
          <option value="All">Status</option>
          <option value="Live">Live</option>
          <option value="Paused">Paused</option>
        </select>
      </div>

      {/* Table card */}
      <section className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="bg-surface-alt text-xs font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3.5 font-bold">Code</th>
                <th className="px-5 py-3.5 font-bold">Type</th>
                <th className="px-5 py-3.5 font-bold">Value</th>
                <th className="px-5 py-3.5 font-bold">Scope</th>
                <th className="px-5 py-3.5 font-bold">Uses/Max</th>
                <th className="px-5 py-3.5 font-bold">Expiry</th>
                <th className="px-5 py-3.5 font-bold">Live</th>
                <th className="px-5 py-3.5 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => (
                <tr key={c.id} className="h-[52px] border-b border-line/60 last:border-0">
                  <td className="px-5 font-mono text-sm font-bold text-primary">{c.code}</td>
                  <td className="px-5 text-[13px] text-muted">{c.discountType === 'percent' ? '%' : 'Flat'}</td>
                  <td className="px-5 font-mono text-sm text-ink">{c.discountType === 'percent' ? `${c.value}%` : `₹${c.value}`}</td>
                  <td className="px-5 text-[13px] capitalize text-muted">{c.scope}</td>
                  <td className="px-5 font-mono text-xs text-ink">{c.used}/{c.maxUses ?? '∞'}</td>
                  <td className="px-5 text-[13px] text-muted">{fmtExpiry(c.expiry)}</td>
                  <td className="px-5">
                    <Switch checked={c.live} onCheckedChange={() => toggle(c.id)} aria-label={`Toggle ${c.code}`} />
                  </td>
                  <td className="px-5 text-right">
                    <Link href="/admin/coupons/new" className="text-[13px] font-bold text-primary hover:underline">Edit</Link>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={8} className="px-5 py-10 text-center text-muted">No coupons match.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Footer */}
        <div className="flex items-center justify-between border-t border-line px-5 py-3 text-xs">
          <span className="text-muted">1-{visible.length} of {rows.length} coupons</span>
          <div className="flex items-center gap-3 text-ink">
            <button className={cn('font-medium', 'text-muted hover:text-ink')}>← Prev</button>
            {['1', '2', '3'].map((p) => (
              <button key={p} className={cn('font-semibold', p === '1' ? 'text-primary' : 'text-muted hover:text-ink')}>{p}</button>
            ))}
            <button className="font-medium text-muted hover:text-ink">Next →</button>
          </div>
        </div>
      </section>
    </div>
  );
}
