'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

import { Switch } from '@/components/ui/switch';

const fieldCls = 'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
const labelCls = 'text-sm font-semibold text-muted';
const sectionCls = 'flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-card';

const KYC = ['Aadhaar Card', 'PAN Card', 'Bank Account', 'Resume'];
const PERF: [string, string, string][] = [
  ['Rating', '★ 4.9', 'text-primary'],
  ['Jobs Done', '156', 'text-ink'],
  ['Tier', 'Gold', 'text-signal'],
  ['Earned', '₹7.84L', 'text-ink'],
  ['Completion', '98%', 'text-success'],
  ['Avg Accept', '2.4 min', 'text-ink'],
];
const RECENT: [string, string, string, 'done' | 'pending'][] = [
  ['Network Setup', 'Jun 20', '₹2,400', 'done'],
  ['Wi-Fi Config', 'Jun 18', '₹1,200', 'done'],
  ['Sysadmin', 'Jun 15', '₹3,600', 'pending'],
  ['Audit', 'Jun 10', '₹4,800', 'done'],
];

export default function EngineerEditPage() {
  const router = useRouter();
  const back = () => router.push('/admin/engineers');

  const [name, setName] = React.useState('Rahul Sharma');
  const [email, setEmail] = React.useState('rahul.sharma@gmail.com');
  const [phone, setPhone] = React.useState('+91 98765 43210');
  const [city, setCity] = React.useState('Bengaluru, Karnataka');
  const [bio, setBio] = React.useState('Experienced network engineer with 8+ years of hands-on technical experience in designing and maintaining complex network infrastructures.');
  const [skills, setSkills] = React.useState(['Networking', 'Cisco', 'Cat6 Cabling']);
  const [certs, setCerts] = React.useState(['CCNA', 'CompTIA Network+']);
  const [level, setLevel] = React.useState('Senior');
  const [years, setYears] = React.useState('8 years');
  const [active, setActive] = React.useState(true);
  const [tier, setTier] = React.useState('Gold');
  const [override, setOverride] = React.useState(false);

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb + save */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <button onClick={back} className="font-medium text-muted hover:text-ink">Engineers</button>
          <span className="text-muted">›</span>
          <span className="font-semibold text-ink">{name} — Edit Profile</span>
        </div>
        <button onClick={back} className="rounded-full bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg">
          Save Changes
        </button>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Personal details */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Personal Details</h2>
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-bg text-[28px] font-bold text-primary">RS</div>
              <button className="rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink">Upload photo</button>
            </div>
            <Field label={<>Full Name <span className="text-danger">*</span></>}>
              <input className={fieldCls} value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <div className="flex gap-4">
              <Field label={<>Email <span className="text-danger">*</span></>} className="flex-1">
                <input className={fieldCls} value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Phone" className="flex-1">
                <input className={fieldCls} value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Field>
            </div>
            <Field label="Location City">
              <input className={fieldCls} value={city} onChange={(e) => setCity(e.target.value)} />
            </Field>
            <Field label="Bio / About">
              <textarea className={`${fieldCls} h-28 resize-none`} value={bio} onChange={(e) => setBio(e.target.value)} />
            </Field>
          </section>

          {/* Skills & Expertise */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Skills & Expertise</h2>
            <ChipField label="Primary Skills" items={skills} onRemove={(i) => setSkills((a) => a.filter((_, j) => j !== i))} />
            <ChipField label="Certifications" items={certs} onRemove={(i) => setCerts((a) => a.filter((_, j) => j !== i))} />
            <div className="flex flex-col gap-3">
              <span className={labelCls}>Experience Level</span>
              <div className="flex flex-wrap gap-8">
                {['Fresher', 'Junior', 'Mid', 'Senior'].map((l) => (
                  <button key={l} onClick={() => setLevel(l)} className="flex items-center gap-2">
                    <span className={'flex h-[18px] w-[18px] items-center justify-center rounded-full border ' + (level === l ? 'border-primary' : 'border-muted')}>
                      {level === l && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                    </span>
                    <span className={'text-sm ' + (level === l ? 'text-ink' : 'text-muted')}>{l}</span>
                  </button>
                ))}
              </div>
            </div>
            <Field label="Years of Experience">
              <input className={fieldCls} value={years} onChange={(e) => setYears(e.target.value)} />
            </Field>
          </section>

          {/* Account settings */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Account Settings</h2>
            <div className="flex items-center justify-between">
              <span className={labelCls}>Account Status</span>
              <div className="flex items-center gap-3">
                <Switch checked={active} onCheckedChange={setActive} aria-label="Account status" />
                <span className={'text-sm font-semibold ' + (active ? 'text-success' : 'text-muted')}>{active ? 'Active' : 'Suspended'}</span>
              </div>
            </div>
            <Field label="Engineer Tier">
              <select className={fieldCls} value={tier} onChange={(e) => setTier(e.target.value)}>
                {['Bronze', 'Silver', 'Gold', 'Platinum'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className={labelCls}>Commission Override</span>
                <div className="flex items-center gap-3">
                  <Switch checked={override} onCheckedChange={setOverride} aria-label="Commission override" />
                  <span className="text-sm font-semibold text-muted">{override ? 'Custom' : 'Default'}</span>
                </div>
              </div>
              <span className="text-xs text-muted">Override only for special cases. Standard tier % applies.</span>
            </div>
            <button className="h-11 rounded-full border border-danger text-sm font-semibold text-danger hover:bg-danger/10">Suspend Account</button>
          </section>
        </div>

        {/* Right sidebar */}
        <div className="flex w-full flex-col gap-6 xl:w-[440px]">
          {/* KYC */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">KYC Verification</h3>
            <div className="flex flex-col">
              {KYC.map((doc) => (
                <div key={doc} className="flex items-center justify-between border-b border-line py-3 last:border-0">
                  <span className="flex items-center gap-3 text-sm text-ink"><span>📄</span> {doc}</span>
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-success/10 px-2 py-1 text-[11px] font-bold text-success">Verified ✓</span>
                    <button className="text-xs font-semibold text-primary">Re-verify</button>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between py-3">
                <span className="flex items-center gap-3 text-sm text-ink"><span>🏅</span> Certifications</span>
                <div className="flex items-center gap-3">
                  <span className="rounded bg-accent/10 px-2 py-1 text-[11px] font-bold text-accent">2 docs</span>
                  <button className="text-xs font-semibold text-primary">View</button>
                </div>
              </div>
            </div>
          </section>

          {/* Performance */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Performance Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              {PERF.map(([k, v, cls]) => (
                <div key={k} className="flex flex-col gap-1 rounded-xl bg-bg p-3">
                  <span className="text-[11px] font-medium uppercase text-muted">{k}</span>
                  <span className={'font-mono text-lg font-bold ' + cls}>{v}</span>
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
            <div className="flex flex-col">
              {RECENT.map(([svc, date, amt, st]) => (
                <div key={svc} className="flex items-center justify-between border-b border-line py-3 last:border-0">
                  <div>
                    <div className="text-sm font-semibold text-ink">{svc}</div>
                    <div className="text-xs text-muted">{date}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[13px] text-ink">{amt}</span>
                    <span className={'rounded px-2 py-1 text-[10px] font-bold ' + (st === 'done' ? 'bg-success/10 text-success' : 'bg-signal/10 text-signal')}>
                      {st === 'done' ? 'Done' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-6 py-4">
        <button className="text-sm font-semibold text-danger">Delete Engineer</button>
        <div className="flex items-center gap-4">
          <button onClick={back} className="text-sm font-semibold text-muted hover:text-ink">Discard</button>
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

function ChipField({ label, items, onRemove }: { label: string; items: string[]; onRemove: (i: number) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <span className={labelCls}>{label}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <span key={s + i} className="flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-muted">
            {s}
            <button onClick={() => onRemove(i)} className="hover:text-ink">✕</button>
          </span>
        ))}
        <button className="rounded-lg border border-dashed border-primary px-3 py-1.5 text-xs font-medium text-primary">+ Add</button>
      </div>
    </div>
  );
}
