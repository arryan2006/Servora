'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

import { Switch } from '@/components/ui/switch';

const fieldCls = 'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
const labelCls = 'text-sm font-semibold text-muted';
const sectionCls = 'flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-card';

const CONTACTS = [
  { initials: 'NT', name: 'Arjun Mehlota', role: 'IT Head', email: 'arjun@nexus.com · +91 98234 56789', primary: true },
  { initials: 'RS', name: 'Riya S.', role: 'Procurement', email: 'riya@nexus.com · +91 98234 56788', primary: false },
  { initials: 'KD', name: 'Kiran D.', role: 'Finance', email: 'kiran@nexus.com · +91 98234 56787', primary: false },
];
const STATS: [string, string][] = [
  ['Total Jobs', '47'],
  ['LTV', '₹1,12,800'],
  ['Avg Rating', '★ 4.8'],
  ['Member Since', 'Jan 2024'],
  ['Booking Int', '23 days'],
  ['Plan', 'Enterprise'],
];
const RECENT: [string, string, string, 'active' | 'done'][] = [
  ['Cloud Audit', 'Priya K.', '₹3,600', 'active'],
  ['Network Mig', 'Rahul S.', '₹2,400', 'done'],
  ['Security', 'Aditya M.', '₹4,800', 'done'],
];

export default function CustomerEditPage() {
  const router = useRouter();
  const back = () => router.push('/admin/customers');

  const [company, setCompany] = React.useState('Nexus Tech Pvt Ltd');
  const [ctype, setCtype] = React.useState('Enterprise');
  const [industry, setIndustry] = React.useState('Information Technology');
  const [gstin, setGstin] = React.useState('22AAAAA0000A1Z5');
  const [address, setAddress] = React.useState('Level 4, Nexus Tower, MG Road, Bengaluru 560001');
  const [active, setActive] = React.useState(true);
  const [note, setNote] = React.useState('');

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb + save */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <button onClick={back} className="font-medium text-muted hover:text-ink">Customers</button>
          <span className="text-muted">›</span>
          <span className="font-semibold text-ink">{company} — Edit</span>
        </div>
        <button onClick={back} className="rounded-full bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg">Save Changes</button>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Company info */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Company Information</h2>
            <Field label={<>Company Name <span className="text-danger">*</span></>}>
              <input className={fieldCls} value={company} onChange={(e) => setCompany(e.target.value)} />
            </Field>
            <div className="flex gap-4">
              <Field label="Company Type" className="flex-1">
                <select className={fieldCls} value={ctype} onChange={(e) => setCtype(e.target.value)}>
                  {['SMB', 'SME', 'B2B', 'Enterprise'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Industry" className="flex-1">
                <input className={fieldCls} value={industry} onChange={(e) => setIndustry(e.target.value)} />
              </Field>
            </div>
            <Field label="GSTIN">
              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <input className="flex-1 bg-transparent text-sm text-ink outline-none" value={gstin} onChange={(e) => setGstin(e.target.value)} />
                <span className="rounded bg-success/10 px-2 py-1 text-[11px] font-bold text-success">Verified ✓</span>
              </div>
            </Field>
            <Field label="Billing Address">
              <textarea className={`${fieldCls} h-20 resize-none`} value={address} onChange={(e) => setAddress(e.target.value)} />
            </Field>
          </section>

          {/* Primary contacts */}
          <section className={sectionCls}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Primary Contacts</h2>
              <button className="rounded-full bg-bg px-3 py-2 text-xs font-semibold text-primary">+ Add Contact</button>
            </div>
            <div className="flex flex-col gap-4">
              {CONTACTS.map((c) => (
                <div key={c.name} className="flex items-center gap-4 rounded-xl bg-bg p-3">
                  <div className={'flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-bg ' + (c.primary ? 'bg-gradient-to-r from-primary to-purple' : 'bg-muted')}>
                    {c.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-ink">{c.name}</span>
                      <span className="text-xs text-muted">• {c.role}</span>
                      {c.primary && <span className="rounded bg-surface px-2 py-0.5 text-[10px] font-bold text-primary">PRIMARY</span>}
                    </div>
                    <div className="text-xs text-muted">{c.email}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    {!c.primary && <button className="text-xs font-semibold text-muted hover:text-ink">Make Primary</button>}
                    <button className="text-muted hover:text-ink">✏️</button>
                    <button className="text-muted hover:text-danger">🗑</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Account settings */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Account Settings</h2>
            <div className="flex items-center justify-between">
              <span className={labelCls}>Account Status</span>
              <div className="flex items-center gap-3">
                <Switch checked={active} onCheckedChange={setActive} aria-label="Account status" />
                <span className={'text-sm font-semibold ' + (active ? 'text-success' : 'text-muted')}>{active ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
            <Field label="Account Type">
              <select className={fieldCls} defaultValue="Enterprise">
                {['SMB', 'SME', 'B2B', 'Enterprise'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Private Rating (Internal)">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((n) => <span key={n} className="text-lg text-signal">★</span>)}
                <span className="text-lg text-signal/50">★</span>
                <span className="ml-2 text-sm font-bold text-signal">4.8</span>
              </div>
            </Field>
            <div className="flex gap-3">
              <button className="h-10 flex-1 rounded-lg bg-signal/10 text-[13px] font-semibold text-signal">Flag Account</button>
              <button className="h-10 flex-1 rounded-lg bg-danger/10 text-[13px] font-semibold text-danger">Block Account</button>
            </div>
          </section>
        </div>

        {/* Right sidebar */}
        <div className="flex w-full flex-col gap-6 xl:w-[380px]">
          {/* Account stats */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Account Stats</h3>
            <div className="flex flex-col">
              {STATS.map(([k, v], i) => (
                <div key={k} className={'flex items-center justify-between py-2.5 ' + (i < STATS.length - 1 ? 'border-b border-line' : '')}>
                  <span className="text-[13px] text-muted">{k}</span>
                  <span className="font-mono text-sm font-bold text-ink">{v}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Recent jobs */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-ink">Recent Jobs</h3>
              <button className="text-[13px] font-semibold text-primary">View all →</button>
            </div>
            <div className="flex flex-col gap-3">
              {RECENT.map(([svc, eng, amt, st]) => (
                <div key={svc} className="flex flex-col gap-2 rounded-xl bg-bg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-ink">{svc}</span>
                    <span className="font-mono text-xs text-ink">{amt}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">{eng}</span>
                    <span className={'rounded px-1.5 py-0.5 text-[10px] font-bold ' + (st === 'active' ? 'bg-bg text-primary' : 'bg-success/10 text-success')}>
                      {st === 'active' ? 'Active' : 'Done'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Admin notes */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Admin Notes (Internal)</h3>
            <textarea className={`${fieldCls} h-24 resize-none`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add internal notes about this customer…" />
            <div>
              <div className="text-sm font-semibold text-muted">Preferred engineers list</div>
              <div className="text-xs text-muted">Add IDs or names of preferred engineers.</div>
            </div>
            <button className="self-end rounded-full bg-bg px-5 py-2 text-xs font-semibold text-primary">Save Note</button>
          </section>
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-6 py-4">
        <button className="text-sm font-semibold text-danger">Delete Customer</button>
        <div className="flex items-center gap-4">
          <button onClick={back} className="text-sm font-semibold text-muted hover:text-ink">Discard Changes</button>
          <button onClick={back} className="rounded-full bg-gradient-to-r from-primary to-purple px-6 py-3 text-sm font-semibold text-bg">Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={'flex flex-col gap-2 ' + (className ?? '')}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}
