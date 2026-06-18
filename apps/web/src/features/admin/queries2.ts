import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { clientConfig } from '@/lib/client-config';
import {
  mockCoupons,
  mockCustomers,
  mockDisputes,
  mockIncentives,
  mockPayments,
  type Coupon,
  type Customer,
  type Dispute,
} from '@/lib/admin-data2';

const mockOr = <T>(mock: T, path: string) =>
  clientConfig.useMocks ? Promise.resolve(mock) : api.get<T>(path);

export function useCustomers() {
  return useQuery<Customer[]>({
    queryKey: ['admin', 'customers'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockCustomers;
      const rows = await api.get<RawCustomer[]>('/admin/customers');
      return rows.map((c) => ({
        id: c.id,
        company: c.companyName ?? '—',
        type: c.gstStatus ?? '—',
        jobs: c.jobs ?? 0,
        ltv: c.lifetimeValue ?? 0,
        engineerRating: c.engineerGivenRating ?? null,
        status: c.status === 'suspended' ? 'suspended' : 'active',
      }));
    },
  });
}
export function usePayments() {
  return useQuery({
    queryKey: ['admin', 'payments'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockPayments;
      const raw = await api.get<RawTransactions>('/admin/transactions');
      return {
        kpis: {
          toCollect: raw.kpis?.toCollectOnCompletion ?? 0,
          commission: raw.kpis?.commission ?? 0,
          pendingPayouts: raw.kpis?.pendingPayouts ?? 0,
        },
        transactions: (raw.transactions ?? []).map((t) => ({
          jobId: t.jobId,
          customer: t.customer,
          service: t.service,
          customerPaid: t.customerPaid ?? null,
          payout: t.engineerPayout ?? null,
          commission: t.commission ?? null,
          state: t.state,
        })),
      } satisfies typeof mockPayments;
    },
  });
}
export function useCoupons() {
  return useQuery({ queryKey: ['admin', 'coupons'], queryFn: () => mockOr<Coupon[]>(mockCoupons, '/coupons') });
}
export function useIncentives() {
  return useQuery({
    queryKey: ['admin', 'incentives'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockIncentives;
      // Page expects an assembled object; the backend exposes it across endpoints.
      const [programs, kpis, tiers] = await Promise.all([
        api.get<RawIncentive[]>('/incentives'),
        api.get<{ bonusesPaid?: number; activeQuests?: number }>('/incentives/kpis'),
        api.get<RawTier[]>('/incentives/tiers'),
      ]);
      return {
        kpis: { bonusesPaid: kpis.bonusesPaid ?? 0, jobsLift: '—', activeQuests: kpis.activeQuests ?? 0 },
        programs: programs.map((p) => ({
          id: p.id,
          name: p.name,
          type: p.type,
          reward: String(p.reward ?? ''),
          live: p.active ?? false,
        })) as (typeof mockIncentives)['programs'],
        tiers: tiers.map((t) => ({
          name: t.tier,
          requirement: `${t.minJobs ?? 0}+ jobs`,
          commission: Math.round(Number(t.commissionRate) * 100),
          perks: Array.isArray(t.perks) ? t.perks.join(', ') : String(t.perks ?? ''),
        })) as (typeof mockIncentives)['tiers'],
        recentBonuses: [] as (typeof mockIncentives)['recentBonuses'],
      };
    },
  });
}

interface RawCustomer {
  id: string;
  companyName?: string;
  gstStatus?: string;
  jobs?: number;
  lifetimeValue?: number;
  engineerGivenRating?: number | null;
  status?: string;
}
interface RawTransactions {
  kpis?: { commission?: number; pendingPayouts?: number; toCollectOnCompletion?: number };
  transactions?: Array<{
    jobId: string;
    customer: string;
    service: string;
    customerPaid?: number | null;
    engineerPayout?: number | null;
    commission?: number | null;
    state: 'captured' | 'charges_on_completion';
  }>;
}
interface RawIncentive { id: string; name: string; type: string; reward?: unknown; active?: boolean }
interface RawTier { tier: string; minJobs?: number; commissionRate: string | number; perks?: string[] | string }
export function useDisputes() {
  return useQuery({ queryKey: ['admin', 'disputes'], queryFn: () => mockOr<Dispute[]>(mockDisputes, '/disputes') });
}

// ── Engineer payouts (manual mode: admin marks paid with a UTR) ──────────────
export interface PayoutRow {
  id: string;
  engineer: string;
  bookingId: string;
  net: number;
  status: 'pending' | 'queued' | 'processing' | 'paid' | 'failed';
  reference: string | null;
  paidAt: string | null;
}

const mockPayouts: PayoutRow[] = [
  { id: 'po_1', engineer: 'Rohit Sharma', bookingId: 'JOB-1041', net: 5751, status: 'pending', reference: null, paidAt: null },
  { id: 'po_2', engineer: 'Asha Verma', bookingId: 'JOB-1040', net: 9026, status: 'pending', reference: null, paidAt: null },
  { id: 'po_3', engineer: 'Rohit Sharma', bookingId: 'JOB-1038', net: 3539, status: 'paid', reference: 'UTR8842190', paidAt: '2026-06-15T10:00:00Z' },
];

/** Raw backend /payouts row → flat view shape (same adapter approach as the dashboard). */
interface RawPayout {
  id: string;
  status: PayoutRow['status'];
  netAmount: string | number;
  payoutReference: string | null;
  paidAt: string | null;
  engineer?: { fullName?: string } | null;
  booking?: { id?: string } | null;
}

export function usePayouts() {
  return useQuery<PayoutRow[]>({
    queryKey: ['admin', 'payouts'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockPayouts;
      const rows = await api.get<RawPayout[]>('/payouts');
      return rows.map((p) => ({
        id: p.id,
        engineer: p.engineer?.fullName ?? '—',
        bookingId: p.booking?.id ?? '—',
        net: Number(p.netAmount),
        status: p.status,
        reference: p.payoutReference ?? null,
        paidAt: p.paidAt ?? null,
      }));
    },
  });
}

export function useMarkPayoutPaid() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reference }: { id: string; reference?: string }) =>
      clientConfig.useMocks
        ? Promise.resolve({ ok: true })
        : api.post(`/payouts/${id}/mark-paid`, { reference }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'payouts'] }),
  });
}
