'use client';

import * as React from 'react';

import { Switch } from '@/components/ui/switch';
import {
  saveIntegration,
  testIntegration,
  toggleIntegration,
  useIntegrations,
} from '@/features/admin/integrations';
import type { Integration } from '@/lib/integrations-mock';
import { cn } from '@/lib/utils';

/**
 * Integrations view (Figma 166-280). PURE VISUAL restyle — every data hook,
 * draft-state model, save/test/toggle mutation and the never-prefill /
 * clear-after-save secret handling is preserved exactly from the original.
 * The only added behaviour is a client-side search filter over the already
 * loaded `items` (no new data fields are invented).
 */
export function IntegrationsView() {
  const { data } = useIntegrations();
  const [items, setItems] = React.useState<Integration[]>([]);
  // Draft values being entered. NEVER pre-filled from stored values.
  const [drafts, setDrafts] = React.useState<Record<string, Record<string, string>>>({});
  const [query, setQuery] = React.useState('');
  React.useEffect(() => {
    if (data) setItems(data);
  }, [data]);

  const setDraft = (p: string, field: string, v: string) =>
    setDrafts((d) => ({ ...d, [p]: { ...d[p], [field]: v } }));

  const save = async (it: Integration) => {
    const values = drafts[it.provider] ?? {};
    await saveIntegration(it.provider, values, it.enabled);
    setItems((list) =>
      list.map((x) =>
        x.provider === it.provider
          ? {
              ...x,
              status: 'connected',
              fields: x.fields.map((f) => (values[f.field] ? { ...f, set: true } : f)),
            }
          : x,
      ),
    );
    setDrafts((d) => ({ ...d, [it.provider]: {} })); // clear — never keep the secret
  };

  const test = async (it: Integration) => {
    const res = (await testIntegration(it.provider)) as { status?: string };
    setItems((list) =>
      list.map((x) =>
        x.provider === it.provider ? { ...x, status: (res.status as Integration['status']) ?? x.status } : x,
      ),
    );
  };

  const toggle = async (it: Integration) => {
    const enabled = !it.enabled;
    await toggleIntegration(it.provider, enabled);
    setItems((list) => list.map((x) => (x.provider === it.provider ? { ...x, enabled } : x)));
  };

  const q = query.trim().toLowerCase();
  const visible = q
    ? items.filter(
        (it) => it.name.toLowerCase().includes(q) || it.purpose.toLowerCase().includes(q),
      )
    : items;

  return (
    <div className="flex flex-col gap-6">
      {/* Title + super-admin badge */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[32px] font-bold leading-none text-ink">Integrations</h1>
        <span className="rounded-full bg-danger/10 px-2.5 py-1 text-[13px] font-bold text-danger">
          Super Admin Only
        </span>
        <div className="relative ml-auto w-full max-w-xs">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search integrations..."
            aria-label="Search integrations"
            className="w-full rounded-full border border-line bg-surface-alt px-4 py-2 text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Security banner — amber, bordered */}
      <div className="flex items-center gap-3 rounded-xl border border-signal bg-surface-alt p-3">
        <span aria-hidden>🔒</span>
        <p className="text-[13px] text-signal">
          All credentials are write-only and AES-256 encrypted. Secrets are never displayed after saving.
        </p>
      </div>

      {/* Integration cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((it) => {
          const connected = it.status === 'connected';
          const error = it.status === 'error';
          const statusCls = connected
            ? 'bg-success/10 text-success'
            : error
              ? 'bg-danger/10 text-danger'
              : 'bg-surface-alt text-muted';
          const statusLabel = connected ? 'Connected' : error ? 'Error' : 'Inactive';
          return (
            <div
              key={it.provider}
              className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5"
            >
              {/* Header: icon + name + status */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-[#1c2840] font-display text-base font-bold text-primary">
                    {it.name.slice(0, 1).toUpperCase()}
                  </span>
                  <h3 className="font-display text-base font-bold text-ink">{it.name}</h3>
                </div>
                <span className={cn('rounded-full px-2.5 py-1 text-[13px] font-bold', statusCls)}>
                  {statusLabel}
                </span>
              </div>

              <p className="truncate text-[13px] text-muted">{it.purpose}</p>

              {/* Enable / Disable */}
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-ink">Enable / Disable</span>
                <Switch
                  checked={it.enabled}
                  onCheckedChange={() => toggle(it)}
                  aria-label={`Enable ${it.name}`}
                />
              </div>

              {/* Config fields (masked) */}
              <div className="flex flex-col gap-4">
                {it.fields.map((field) => (
                  <div key={field.field} className="flex flex-col gap-2">
                    <label className="text-[13px] font-semibold text-muted">{field.label}</label>
                    <div className="relative">
                      <input
                        type="password"
                        autoComplete="off"
                        placeholder={field.set ? '●●●●●●●●●●●●' : 'Enter value'}
                        value={drafts[it.provider]?.[field.field] ?? ''}
                        onChange={(e) => setDraft(it.provider, field.field, e.target.value)}
                        className="h-10 w-full rounded-xl border border-transparent bg-surface-alt px-3 pr-9 font-mono text-sm text-ink placeholder:text-muted outline-none focus:border-primary focus:ring-2 focus:ring-primary"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted"
                      >
                        🔒
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-auto flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => test(it)}
                  className="h-8 flex-1 rounded-2xl border border-[#4b5563] text-[13px] font-semibold text-muted transition-colors hover:text-ink"
                >
                  Test Connection
                </button>
                <button
                  type="button"
                  onClick={() => save(it)}
                  className="h-8 flex-1 rounded-2xl bg-gradient-to-r from-primary to-purple text-[13px] font-semibold text-white hover:opacity-90"
                >
                  Save
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          {items.length === 0 ? 'Loading integrations…' : 'No integrations match your search.'}
        </p>
      ) : null}
    </div>
  );
}
