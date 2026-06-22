'use client';

import * as React from 'react';
import Link from 'next/link';

import { Switch } from '@/components/ui/switch';
import { useAdminServices } from '@/features/admin/queries';
import type { AdminService } from '@/lib/admin-data';

// Skill hint shown under the service name (mock — derived from category).
const SKILL_HINT: Record<string, string> = {
  Network: 'Networking · Cisco',
  Cloud: 'AWS · Azure',
  Security: 'CISSP · Pen Test',
  Sysadmin: 'Linux · Windows',
  Helpdesk: 'Tech Support',
  Custom: '—',
};

export default function ServicesAdminPage() {
  const { data } = useAdminServices();
  const [rows, setRows] = React.useState<AdminService[]>([]);
  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState('All');
  const [status, setStatus] = React.useState('All');

  const toggleLive = (id: string) => setRows((r) => r.map((s) => (s.id === id ? { ...s, live: !s.live } : s)));

  const categories = ['All', ...Array.from(new Set(rows.map((s) => s.category)))];
  const visible = rows.filter((s) => {
    if (query && !s.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (category !== 'All' && s.category !== category) return false;
    if (status === 'Live' && !s.live) return false;
    if (status === 'Off' && s.live) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-ink">Services</h2>
        <Link
          href="/admin/services/new"
          className="rounded-full bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg"
        >
          + Create Service
        </Link>
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5">
          <span className="text-muted">🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary"
        >
          {categories.map((c) => (
            <option key={c}>{c === 'All' ? 'Category' : c}</option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="All">Status</option>
          <option value="Live">Live</option>
          <option value="Off">Off</option>
        </select>
      </div>

      {/* Services table */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[10px] font-bold uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-bold">Name</th>
                <th className="px-5 py-3 font-bold">Category</th>
                <th className="px-5 py-3 font-bold">Base Price</th>
                <th className="px-5 py-3 font-bold">Est. Duration</th>
                <th className="px-5 py-3 text-center font-bold">Live</th>
                <th className="px-5 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-4">
                    <div className="font-display font-medium text-ink">{s.name}</div>
                    <div className="text-xs text-muted">{SKILL_HINT[s.category] ?? s.category}</div>
                  </td>
                  <td className="px-5 py-4 text-[13px] text-muted">{s.category}</td>
                  <td className="px-5 py-4 font-mono text-[13px] font-medium text-primary">
                    {s.price ? `₹${s.price.toLocaleString('en-IN')}/hr` : 'Quote'}
                  </td>
                  <td className="px-5 py-4 text-[13px] text-muted">{s.durationMin ? `${s.durationMin} min` : '–'}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center">
                      <Switch checked={s.live} onCheckedChange={() => toggleLive(s.id)} aria-label={`Toggle ${s.name}`} />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-3 text-[13px] font-semibold">
                      <Link href="/admin/services/new" className="text-primary">Edit</Link>
                      <Link href="/admin/services/new" className="text-muted">Details</Link>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted">No services match.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
