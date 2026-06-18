import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { clientConfig } from '@/lib/client-config';
import {
  mockAdminServices,
  mockActiveEngineers,
  mockCandidates,
  mockJobs,
  mockPendingEngineers,
  mockUnassigned,
  type AdminService,
  type ActiveEngineer,
  type Candidate,
  type DispatchJob,
  type Job,
  type PendingEngineer,
} from '@/lib/admin-data';

const mockOr = <T>(mock: T, path: string) =>
  clientConfig.useMocks ? Promise.resolve(mock) : api.get<T>(path);

// The backend returns raw Prisma rows (nested service/customer/engineer objects,
// string decimals); these adapters flatten them to the flat view shapes the admin
// components expect. Mirrors the dashboard adapter.

interface RawBooking {
  id: string;
  status: string;
  total?: string | number | null;
  service?: { name?: string; requiredSkills?: string[] } | null;
  customer?: { companyName?: string } | null;
  engineer?: { fullName?: string } | null;
  address?: { label?: string; city?: string } | null;
}

export function useJobs() {
  return useQuery<Job[]>({
    queryKey: ['admin', 'jobs'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockJobs;
      const rows = await api.get<RawBooking[]>('/bookings/admin/all');
      return rows.map((j) => ({
        id: j.id,
        service: j.service?.name ?? '—',
        customer: j.customer?.companyName ?? '—',
        engineer: j.engineer?.fullName ?? null,
        status: j.status as Job['status'],
        amount: j.total != null ? Number(j.total) : 0,
      }));
    },
  });
}

interface RawService {
  id: string;
  name: string;
  category: string;
  basePrice: string | number;
  estimatedMinutes: number;
  active: boolean;
}

export function useAdminServices() {
  return useQuery<AdminService[]>({
    queryKey: ['admin', 'services'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockAdminServices;
      const rows = await api.get<RawService[]>('/catalog/admin/services');
      return rows.map((s) => ({
        id: s.id,
        name: s.name,
        category: s.category,
        price: Number(s.basePrice),
        durationMin: s.estimatedMinutes,
        live: s.active,
      }));
    },
  });
}

interface RawEngineer {
  id: string;
  fullName?: string;
  skills?: string[];
  rating?: number;
  jobsCompleted?: number;
  tier?: string;
  availability?: string;
  createdAt?: string;
}

export function useEngineers() {
  return useQuery({
    queryKey: ['admin', 'engineers'],
    queryFn: async () => {
      if (clientConfig.useMocks) {
        return { pending: mockPendingEngineers, active: mockActiveEngineers };
      }
      const [pending, active] = await Promise.all([
        api.get<RawEngineer[]>('/engineers/pending'),
        api.get<RawEngineer[]>('/engineers'),
      ]);
      return {
        pending: pending.map<PendingEngineer>((e) => ({
          id: e.id,
          name: e.fullName ?? '—',
          skills: e.skills ?? [],
          kyc: { aadhaar: false, pan: false, bank: false },
          appliedAt: e.createdAt ?? '',
        })),
        active: active.map<ActiveEngineer>((e) => ({
          id: e.id,
          name: e.fullName ?? '—',
          skills: e.skills ?? [],
          rating: e.rating ?? 0,
          jobs: e.jobsCompleted ?? 0,
          tier: e.tier ?? 'bronze',
          status: e.availability === 'online' ? 'online' : 'offline',
        })),
      };
    },
  });
}

export function useDispatchQueue() {
  return useQuery<DispatchJob[]>({
    queryKey: ['admin', 'dispatch'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockUnassigned;
      const rows = await api.get<RawBooking[]>('/dispatch/unassigned');
      return rows.map((j) => ({
        id: j.id,
        service: j.service?.name ?? '—',
        customer: j.customer?.companyName ?? '—',
        // line1 is encrypted at rest; show the plaintext label + city instead.
        address: [j.address?.label, j.address?.city].filter(Boolean).join(', ') || '—',
        requiredSkills: j.service?.requiredSkills ?? [],
      }));
    },
  });
}

export function candidatesFor(jobId: string): Candidate[] {
  return mockCandidates[jobId] ?? [];
}
