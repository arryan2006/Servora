'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { cn } from '@/lib/utils';
import { logoutRequest } from '@/lib/api-client';

const NAV: { href: string; label: string; icon: string; superAdmin?: boolean; badge?: string }[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/admin/dispatch', label: 'Dispatch', icon: '🛰️' },
  { href: '/admin/jobs', label: 'Jobs', icon: '🧾' },
  { href: '/admin/engineers', label: 'Engineers', icon: '👷' },
  { href: '/admin/services', label: 'Services', icon: '🧰' },
  { href: '/admin/customers', label: 'Customers', icon: '🏢' },
  { href: '/admin/payments', label: 'Payments', icon: '💳' },
  { href: '/admin/wallet', label: 'Wallet', icon: '👛', badge: '₹2.8L' },
  { href: '/admin/coupons', label: 'Coupons', icon: '🎟️' },
  { href: '/admin/disputes', label: 'Disputes', icon: '⚖️' },
  { href: '/admin/incentives', label: 'Incentives', icon: '🎯' },
  { href: '/admin/integrations', label: 'Integrations', icon: '🔌', superAdmin: true },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: '📜' },
];

const IDLE_MS = 15 * 60 * 1000; // auto-logout after 15 min inactivity (B3)

function titleFor(pathname: string): string {
  const item = [...NAV].sort((a, b) => b.href.length - a.href.length).find((n) => pathname.startsWith(n.href));
  return item?.label ?? 'Admin';
}

export function AdminShell({ role, children }: { role: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const items = NAV.filter((n) => !n.superAdmin || role === 'super_admin');

  const logout = React.useCallback(async () => {
    await logoutRequest();
    router.replace('/login');
  }, [router]);

  // Inactivity auto-logout for the admin panel (B3).
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(logout, IDLE_MS);
    };
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reset));
    };
  }, [logout]);

  const roleLabel = role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN';

  return (
    <div className="dark flex min-h-screen bg-bg text-ink">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-sidebar md:flex">
        <div className="flex h-16 items-center gap-3 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-gradient-to-br from-primary to-purple font-display text-sm font-extrabold text-white">
            SA
          </div>
          <span className="font-display text-base font-extrabold text-ink">Servora Admin</span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  'flex items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:bg-surface-alt hover:text-ink',
                )}
              >
                <span className="text-base">{n.icon}</span>
                <span className="flex-1">{n.label}</span>
                {n.badge ? (
                  <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-bg">{n.badge}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 border-t border-line p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft font-display text-sm font-bold text-primary">
            RA
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-ink">Rahul Admin</div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-primary">{roleLabel}</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center gap-4 border-b border-line bg-surface/60 px-6 backdrop-blur">
          <h1 className="font-display text-xl font-bold text-ink">{titleFor(pathname)}</h1>
          <div className="mx-auto hidden w-full max-w-md items-center gap-2 rounded-full border border-line bg-surface-alt px-4 py-2 text-sm text-muted lg:flex">
            <span>🔍</span>
            <span>Search anything…</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-alt text-base"
              aria-label="Notifications"
            >
              🔔
            </button>
            <button
              onClick={logout}
              className="rounded-full border border-line bg-surface-alt px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
            >
              Log out
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden p-6">{children}</main>
      </div>
    </div>
  );
}
