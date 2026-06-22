'use client';

import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type Tone = 'success' | 'signal' | 'danger' | 'primary';

type AuditEntry = {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  tone: Tone;
  entity: string;
  details: string;
  ip: string;
};

// Static mock — no audit-logs data hook exists yet in src/features or src/lib.
const SAMPLE: AuditEntry[] = [
  {
    id: '1',
    timestamp: '2025-06-20 10:42:18',
    actor: 'rahul.admin',
    role: 'Super Admin',
    action: 'Approved Engineer',
    tone: 'success',
    entity: 'ENG-0241',
    details: 'KYC approved for Amit Kumar',
    ip: '103.x.x.x',
  },
  {
    id: '2',
    timestamp: '2025-06-20 10:35:12',
    actor: 'rahul.admin',
    role: 'Super Admin',
    action: 'Viewed PII',
    tone: 'signal',
    entity: 'CUST-0847',
    details: 'Customer contact accessed',
    ip: '103.x.x.x',
  },
  {
    id: '3',
    timestamp: '2025-06-20 10:12:05',
    actor: 'rahul.admin',
    role: 'Super Admin',
    action: 'Created Coupon',
    tone: 'success',
    entity: 'CPN-FIRST500',
    details: 'First order flat ₹500 discount',
    ip: '103.x.x.x',
  },
  {
    id: '4',
    timestamp: '2025-06-20 09:45:33',
    actor: 'rahul.admin',
    role: 'Super Admin',
    action: 'Marked Paid',
    tone: 'success',
    entity: 'PAY-1842',
    details: 'Payout UTR: HDFC8827161',
    ip: '103.x.x.x',
  },
  {
    id: '5',
    timestamp: '2025-06-20 09:12:44',
    actor: 'priya.admin',
    role: 'Moderator',
    action: 'Rejected Engineer',
    tone: 'danger',
    entity: 'ENG-0238',
    details: 'Incomplete document upload',
    ip: '112.x.x.x',
  },
  {
    id: '6',
    timestamp: '2025-06-20 08:55:10',
    actor: 'priya.admin',
    role: 'Moderator',
    action: 'Updated Service',
    tone: 'success',
    entity: 'SVC-Network',
    details: 'Base price updated to ₹1200',
    ip: '112.x.x.x',
  },
  {
    id: '7',
    timestamp: '2025-06-20 08:30:22',
    actor: 'system.bot',
    role: 'System',
    action: 'Sent Quote',
    tone: 'success',
    entity: 'JOB-0845',
    details: 'Automatic dispatch triggered',
    ip: 'localhost',
  },
  {
    id: '8',
    timestamp: '2025-06-20 08:15:00',
    actor: 'rahul.admin',
    role: 'Super Admin',
    action: 'Changed Tier',
    tone: 'success',
    entity: 'ENG-0201',
    details: 'Platinum upgrade processed',
    ip: '103.x.x.x',
  },
];

const ACTION_OPTIONS = ['All Actions', 'Approved Engineer', 'Rejected Engineer', 'Viewed PII', 'Marked Paid'];
const ENTITY_OPTIONS = ['All Entities', 'Engineer', 'Customer', 'Payment', 'Service', 'Coupon', 'Job'];

export default function AuditLogsPage() {
  const [actor, setActor] = React.useState('');
  const [action, setAction] = React.useState(ACTION_OPTIONS[0]);
  const [entity, setEntity] = React.useState(ENTITY_OPTIONS[0]);

  const rows = React.useMemo(() => {
    return SAMPLE.filter((r) => {
      if (actor && !r.actor.toLowerCase().includes(actor.toLowerCase())) return false;
      if (action !== ACTION_OPTIONS[0] && r.action !== action) return false;
      return true;
    });
  }, [actor, action]);

  return (
    <div className="flex flex-col gap-6">
      {/* Filter row */}
      <Card className="flex flex-wrap items-center gap-5 p-5">
        <div className="flex items-center gap-2 text-sm font-medium text-ink">
          <CalendarIcon className="h-4 w-4 text-muted" />
          <span>Jun 14 - Jun 20, 2025</span>
        </div>

        <span className="h-6 w-px bg-line" aria-hidden />

        <input
          value={actor}
          onChange={(e) => setActor(e.target.value)}
          placeholder="Search Actor..."
          className="w-[200px] bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
        />

        <span className="h-6 w-px bg-line" aria-hidden />

        <select
          value={action}
          onChange={(e) => setAction(e.target.value)}
          className="w-[180px] cursor-pointer bg-transparent text-sm text-ink focus:outline-none"
        >
          {ACTION_OPTIONS.map((o) => (
            <option key={o} value={o} className="bg-surface text-ink">
              {o}
            </option>
          ))}
        </select>

        <span className="h-6 w-px bg-line" aria-hidden />

        <select
          value={entity}
          onChange={(e) => setEntity(e.target.value)}
          className="w-[180px] cursor-pointer bg-transparent text-sm text-ink focus:outline-none"
        >
          {ENTITY_OPTIONS.map((o) => (
            <option key={o} value={o} className="bg-surface text-ink">
              {o}
            </option>
          ))}
        </select>
      </Card>

      {/* Audit table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="py-3 pl-5 pr-4 font-bold">Timestamp</th>
                <th className="py-3 pr-4 font-bold">Actor</th>
                <th className="py-3 pr-4 font-bold">Action</th>
                <th className="py-3 pr-4 font-bold">Entity</th>
                <th className="py-3 pr-4 font-bold">Details</th>
                <th className="py-3 pr-5 font-bold">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-line/60 last:border-0">
                  <td className="py-3 pl-5 pr-4 font-mono text-xs text-muted">{r.timestamp}</td>
                  <td className="py-3 pr-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-ink">{r.actor}</span>
                      <span className="text-xs text-muted">{r.role}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge tone={r.tone}>{r.action}</Badge>
                  </td>
                  <td className="py-3 pr-4 font-mono text-[13px] text-primary">{r.entity}</td>
                  <td className="py-3 pr-4 text-ink">{r.details}</td>
                  <td className="py-3 pr-5 font-mono text-[11px] text-muted">{r.ip}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-muted">
                    No audit entries match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-muted">Showing 1-{rows.length} of 24,842 logs</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" disabled>
            Previous
          </Button>
          <Button variant="primary" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
