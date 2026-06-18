import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { clientConfig } from '@/lib/client-config';
import { decorateIntegrations, mockIntegrations, type Integration } from '@/lib/integrations-mock';

export function useIntegrations() {
  return useQuery<Integration[]>({
    queryKey: ['admin', 'integrations'],
    queryFn: async () => {
      if (clientConfig.useMocks) return mockIntegrations;
      // Backend returns provider + fields[{field,set}] (no display text) — decorate
      // with names/purposes/labels so live mode renders the same as mocks.
      const rows = await api.get('/admin/integrations');
      return decorateIntegrations(rows as Parameters<typeof decorateIntegrations>[0]);
    },
  });
}

/** Save (encrypted server-side) — only non-empty fields; values never echoed back. */
export async function saveIntegration(provider: string, values: Record<string, string>, enabled?: boolean) {
  if (clientConfig.useMocks) return { saved: true };
  return api.put(`/admin/integrations/${provider}`, { values, enabled });
}
export async function testIntegration(provider: string) {
  if (clientConfig.useMocks) return { ok: true, status: 'connected' };
  return api.post(`/admin/integrations/${provider}/test`);
}
export async function toggleIntegration(provider: string, enabled: boolean) {
  if (clientConfig.useMocks) return { provider, enabled };
  return api.post(`/admin/integrations/${provider}/toggle`, { enabled });
}
