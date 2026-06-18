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
  return useQuery({ queryKey: ['admin', 'customers'], queryFn: () => mockOr<Customer[]>(mockCustomers, '/admin/customers') });
}
export function usePayments() {
  return useQuery({ queryKey: ['admin', 'payments'], queryFn: () => mockOr(mockPayments, '/admin/transactions') });
}
export function useCoupons() {
  return useQuery({ queryKey: ['admin', 'coupons'], queryFn: () => mockOr<Coupon[]>(mockCoupons, '/coupons') });
}
export function useIncentives() {
  return useQuery({ queryKey: ['admin', 'incentives'], queryFn: () => mockOr(mockIncentives, '/incentives') });
}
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
