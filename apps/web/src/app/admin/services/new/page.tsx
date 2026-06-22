'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

import { Switch } from '@/components/ui/switch';

const CATEGORIES = ['Network', 'Cloud', 'Security', 'Sysadmin', 'Helpdesk', 'Custom'];

const fieldDark = 'w-full rounded-xl bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary';
const labelCls = 'text-xs font-bold uppercase tracking-wide text-muted';
const sectionCls = 'flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-card';

export default function ServiceEditorPage() {
  const router = useRouter();
  const [title, setTitle] = React.useState('');
  const [tagline, setTagline] = React.useState('');
  const [category, setCategory] = React.useState('Network');
  const [price, setPrice] = React.useState('1200');
  const [duration, setDuration] = React.useState('180');
  const [skills, setSkills] = React.useState<string[]>(['Networking', 'Cisco', 'Cat6 Cabling']);
  const [skillDraft, setSkillDraft] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [included, setIncluded] = React.useState<string[]>([
    'Site survey & network planning',
    'Hardware installation (Routers, Switches, APs)',
    'Cable management and termination (Cat6/Cat6A)',
    'VLAN configuration and IP address management',
    'Security firewall setup and testing',
  ]);
  const [addons, setAddons] = React.useState([
    { name: 'UPS Backup Configuration', price: '2000' },
    { name: 'Network Documentation', price: '1500' },
    { name: 'Extended 30-day Support', price: '3000' },
  ]);
  const [published, setPublished] = React.useState(true);
  const [visibility, setVisibility] = React.useState<'public' | 'private'>('public');

  const back = () => router.push('/admin/services');

  const addSkill = () => {
    const v = skillDraft.trim();
    if (v) {
      setSkills((s) => [...s, v]);
      setSkillDraft('');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb + publish */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <button onClick={back} className="font-medium text-muted hover:text-ink">Services</button>
          <span className="text-muted">›</span>
          <span className="font-semibold text-ink">Add New Service</span>
        </div>
        <button onClick={back} className="rounded-full bg-gradient-to-r from-primary to-purple px-5 py-2.5 text-sm font-semibold text-bg">
          Publish Service
        </button>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Basic Information */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Basic Information</h2>
            <Field label={<>Service Title <span className="text-danger">*</span></>}>
              <input className={fieldDark} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Network Infrastructure Setup" />
            </Field>
            <div className="flex flex-col gap-1.5">
              <label className={labelCls}>Short Tagline</label>
              <input className={fieldDark} value={tagline} maxLength={120} onChange={(e) => setTagline(e.target.value)} placeholder="e.g. Complete network design, installation & configuration" />
              <span className="text-right text-[11px] text-muted">{tagline.length} / 120 characters</span>
            </div>
            <Field label={<>Category <span className="text-danger">*</span></>}>
              <select className={`${fieldDark} border border-line`} value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <div className="flex gap-4">
              <Field label={<>Base Price (₹/hr) <span className="text-danger">*</span></>} className="flex-1">
                <input className={`${fieldDark} font-mono`} value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))} placeholder="1200" />
              </Field>
              <Field label="Estimated Duration (mins)" className="flex-1">
                <input className={`${fieldDark} font-mono`} value={duration} onChange={(e) => setDuration(e.target.value.replace(/\D/g, ''))} placeholder="180" />
              </Field>
            </div>
            <div className="flex flex-col gap-2">
              <label className={labelCls}>Required Skills</label>
              <div className="flex flex-wrap items-center gap-2 rounded-xl bg-bg p-3">
                {skills.map((s, i) => (
                  <span key={s + i} className="flex items-center gap-2 rounded-lg bg-surface px-3 py-1.5 text-[13px] font-semibold text-primary">
                    {s}
                    <button onClick={() => setSkills((arr) => arr.filter((_, j) => j !== i))} className="text-muted hover:text-ink">✕</button>
                  </span>
                ))}
                <input
                  value={skillDraft}
                  onChange={(e) => setSkillDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="+ Add skill"
                  className="min-w-24 flex-1 bg-transparent px-2 py-1 text-[13px] text-ink placeholder:text-muted outline-none"
                />
              </div>
            </div>
          </section>

          {/* Full Description */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Full Description</h2>
            <div className="overflow-hidden rounded-xl border border-line">
              <div className="flex gap-4 border-b border-line bg-bg px-3 py-2 text-muted">
                {['B', 'I', '☰', '⒈', '🔗'].map((t, i) => <span key={i} className="text-sm">{t}</span>)}
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={2000}
                className="h-60 w-full resize-none bg-surface p-4 text-sm leading-relaxed text-ink placeholder:text-muted outline-none"
                placeholder="Describe what this service includes…"
              />
            </div>
            <span className="text-right text-[11px] text-muted">{description.length} / 2000 characters</span>
          </section>

          {/* What's Included */}
          <section className={sectionCls}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">What's Included</h2>
              <span className="text-xs text-muted">These appear on the customer-facing page</span>
            </div>
            <div className="flex flex-col gap-3">
              {included.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-muted">⋮⋮</span>
                  <input
                    value={item}
                    onChange={(e) => setIncluded((arr) => arr.map((x, j) => (j === i ? e.target.value : x)))}
                    className="h-12 flex-1 rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button onClick={() => setIncluded((arr) => arr.filter((_, j) => j !== i))} className="text-muted hover:text-danger">🗑</button>
                </div>
              ))}
              <button onClick={() => setIncluded((arr) => [...arr, ''])} className="py-2 text-sm font-semibold text-primary">+ Add bullet point</button>
            </div>
          </section>

          {/* Service Add-ons */}
          <section className={sectionCls}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Service Add-ons</h2>
              <button onClick={() => setAddons((a) => [...a, { name: '', price: '' }])} className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-bg">
                + Add add-on
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {addons.map((a, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-bg p-3">
                  <input
                    value={a.name}
                    onChange={(e) => setAddons((arr) => arr.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                    placeholder="Add-on name"
                    className="h-10 flex-1 rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex h-10 w-32 items-center rounded-lg border border-line bg-surface px-3">
                    <span className="text-muted">₹</span>
                    <input
                      value={a.price}
                      onChange={(e) => setAddons((arr) => arr.map((x, j) => (j === i ? { ...x, price: e.target.value.replace(/\D/g, '') } : x)))}
                      className="w-full bg-transparent font-mono text-sm text-ink outline-none"
                    />
                  </div>
                  <button onClick={() => setAddons((arr) => arr.filter((_, j) => j !== i))} className="text-muted hover:text-danger">🗑</button>
                </div>
              ))}
            </div>
          </section>

          {/* Media & Gallery */}
          <section className={sectionCls}>
            <h2 className="font-display text-lg font-bold text-ink">Media & Gallery</h2>
            <p className="text-[13px] text-muted">Upload photos that represent this service. Min 1, max 8 images. JPG/PNG, max 5MB each.</p>
            <div className="flex h-36 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-muted/40">
              <span className="text-2xl">☁️</span>
              <p className="text-sm font-medium text-muted">Drag & drop images here, or click to browse</p>
              <p className="text-[11px] text-muted">JPG, PNG up to 5MB</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex w-[120px] flex-col gap-2">
                  <div className="flex h-[90px] items-center justify-center rounded-lg bg-white/90 text-xl">🖼️</div>
                  <span className="text-[11px] text-muted">{i === 0 ? '★ Cover' : 'Service photo'}</span>
                </div>
              ))}
              <div className="flex h-[90px] w-[120px] items-center justify-center rounded-lg border border-dashed border-line text-xs font-semibold text-muted">+ Add</div>
            </div>
          </section>
        </div>

        {/* Right sidebar */}
        <div className="flex w-full flex-col gap-6 xl:w-[380px]">
          {/* Publish settings */}
          <section className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Publish Settings</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Service Status</span>
              <Switch checked={published} onCheckedChange={setPublished} aria-label="Service status" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted">Published since</span>
              <span className="text-[13px] font-semibold text-ink">Jun 20, 2025</span>
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-semibold text-muted">Visibility</span>
              {(['public', 'private'] as const).map((v) => (
                <button key={v} onClick={() => setVisibility(v)} className="flex items-center gap-2 text-left">
                  <span className={'flex h-3.5 w-3.5 items-center justify-center rounded-full border ' + (visibility === v ? 'border-primary' : 'border-muted')}>
                    {visibility === v && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </span>
                  <span className={'text-sm ' + (visibility === v ? 'text-ink' : 'text-muted')}>{v === 'public' ? 'Public' : 'Private (invite-only)'}</span>
                </button>
              ))}
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex flex-col gap-3">
              <button onClick={back} className="h-12 rounded-xl bg-gradient-to-r from-primary to-purple text-base font-bold text-bg">Publish Service</button>
              <button onClick={back} className="h-11 rounded-xl border border-line text-sm font-semibold text-muted hover:text-ink">Save as Draft</button>
              <button className="text-[13px] font-semibold text-primary">Preview on website ↗</button>
            </div>
          </section>

          {/* SEO */}
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">SEO & Discoverability</h3>
            <Field label="Meta Title">
              <input className={fieldDark} defaultValue="Network Infrastructure Setup | Servora" />
            </Field>
            <Field label="Meta Description">
              <textarea className={`${fieldDark} h-20 resize-none`} defaultValue="Professional network infrastructure setup including hardware installation, cabling, and security configuration by certified engineers." />
            </Field>
            <Field label="URL Slug">
              <div className="flex h-11 items-center rounded-lg bg-bg pl-3 text-[13px]">
                <span className="text-muted">servora.in/services/</span>
                <span className="font-semibold text-primary">network-infrastructure-setup</span>
              </div>
            </Field>
          </section>

          {/* Performance */}
          <section className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <h3 className="font-display text-base font-bold text-ink">Service Performance</h3>
            {[
              ['Jobs done', '128'],
              ['Avg Rating', '★ 4.8'],
              ['Revenue', '₹3.07L'],
              ['Active Engineers', '18'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{k}</span>
                <span className="text-base font-bold text-ink">{v}</span>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={'flex flex-col gap-1.5 ' + (className ?? '')}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}
