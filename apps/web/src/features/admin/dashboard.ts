import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { clientConfig } from '@/lib/client-config';
import { mockDashboard, type DashboardData } from '@/lib/admin-mock';

/** Dashboard data — mock until the backend switch (NEXT_PUBLIC_USE_MOCKS) is off. */
export function useDashboard() {
  return useQuery<DashboardData>({
    queryKey: ['admin', 'dashboard'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockDashboard;
      // The backend returns recentJobs as raw booking rows (nested customer/
      // service/engineer objects + string totals); flatten to the view shape.
      const raw = await api.get<RawDashboard>('/admin/dashboard');
      return {
        kpis: raw.kpis,
        revenue7d: raw.revenue7d,
        recentJobs: (raw.recentJobs ?? []).map((j) => ({
          id: j.id,
          service: j.service?.name ?? '—',
          customer: j.customer?.companyName ?? j.customer?.name ?? '—',
          engineer: j.engineer?.fullName ?? null,
          status: j.status,
          amount: j.total != null ? Number(j.total) : (j.amount ?? 0),
        })),
      };
    },
  });
}

/** Raw backend shape for /admin/dashboard (recentJobs = booking rows). */
interface RawDashboard {
  kpis: DashboardData['kpis'];
  revenue7d: DashboardData['revenue7d'];
  recentJobs: Array<{
    id: string;
    status: string;
    total?: string | number | null;
    amount?: number;
    service?: { name?: string } | null;
    customer?: { companyName?: string; name?: string } | null;
    engineer?: { fullName?: string } | null;
  }>;
}
