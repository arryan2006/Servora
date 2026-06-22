'use client';

import * as React from 'react';
import Link from 'next/link';

import { useCustomers } from '@/features/admin/queries2';
import { cn, formatINR } from '@/lib/utils';

function statusBadge(status: string) {
  if (status === 'active') return { label: 'Active', cls: 'bg-success/10 text-success' };
  if (status === 'flagged') return { label: 'Flagged', cls: 'bg-signal/10 text-signal' };
  return { label: 'Inactive', cls: 'bg-muted/10 text-muted' };
}

export default function CustomersPage() {
  const { data = [], isLoading } = useCustomers();
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('All');
  const [type, setType] = React.useState('All');

  const types = ['All', ...Array.from(new Set(data.map((c) => c.type)))];
  const rows = data.filter((c) => {
    if (query && !c.company.toLowerCase().includes(query.toLowerCase())) return false;
    if (status !== 'All' && c.status !== status.toLowerCase()) return false;
    if (type !== 'All' && c.type !== type) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-ink">Customers</h2>
        <Link href="/admin/customers/edit" className="rounded-full bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg">
          + Add Customer
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5">
          <span className="text-muted">🔍</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search customers…" className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary">
          <option value="All">All Status</option>
          <option value="active">Active</option>
          <option value="suspended">Inactive</option>
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary">
          {types.map((t) => <option key={t}>{t === 'All' ? 'All Types' : t}</option>)}
        </select>
      </div>

      {/* Table */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="bg-surface-alt text-[10px] font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-bold">Company</th>
                <th className="px-5 py-3 font-bold">Type</th>
                <th className="px-5 py-3 font-bold">Jobs</th>
                <th className="px-5 py-3 font-bold">LTV</th>
                <th className="px-5 py-3 font-bold">Status</th>
                <th className="px-5 py-3 font-bold">Joined</th>
                <th className="px-5 py-3 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-muted">Loading…</td></tr>
              ) : rows.map((c) => {
                const b = statusBadge(c.status);
                return (
                  <tr key={c.id} className="border-b border-line/60 last:border-0 hover:bg-surface-alt">
                    <td className="px-5 py-4 font-semibold text-ink">{c.company}</td>
                    <td className="px-5 py-4 text-muted">{c.type}</td>
                    <td className="px-5 py-4 font-mono text-[13px] text-ink">{c.jobs}</td>
                    <td className="px-5 py-4 font-mono text-[13px] text-ink">{formatINR(c.ltv)}</td>
                    <td className="px-5 py-4">
                      <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', b.cls)}>{b.label}</span>
                    </td>
                    <td className="px-5 py-4 text-[13px] text-muted">—</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <Link href="/admin/customers/edit" className="text-[13px] font-semibold text-primary">View →</Link>
                        {b.label === 'Flagged' && <button className="text-[13px] font-semibold text-signal">🚩 Flag</button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!isLoading && rows.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-muted">No customers match.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between p-5">
          <span className="text-[13px] text-muted">1–{rows.length} of {data.length} customers</span>
          <div className="flex items-center gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted">‹</button>
            {['1', '2', '3', '…', '41'].map((p, i) => (
              <button key={i} className={cn('flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[13px] font-semibold', p === '1' ? 'bg-primary text-bg' : 'border border-line text-muted')}>{p}</button>
            ))}
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted">›</button>
          </div>
        </div>
      </section>
    </div>
  );
}
