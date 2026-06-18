export interface IntegrationField {
  field: string;
  label: string;
  set: boolean; // whether a value is stored (the value itself is NEVER returned)
}
export interface Integration {
  provider: string;
  name: string;
  purpose: string;
  status: 'connected' | 'not_set' | 'error';
  enabled: boolean;
  fields: IntegrationField[];
}

/**
 * Presentation metadata for each integration: display name, purpose, and the
 * human label for every field. Single source of truth for BOTH the mock list
 * and live data — the backend only returns field *names* + whether they're set,
 * so live responses are decorated with these labels (see decorateIntegrations).
 */
export interface ProviderMeta {
  name: string;
  purpose: string;
  /** field name → label (insertion order = render order) */
  labels: Record<string, string>;
}

export const INTEGRATION_META: Record<string, ProviderMeta> = {
  surepass: { name: 'Surepass', purpose: 'GST + identity KYC', labels: { token: 'API token', baseUrl: 'Base URL' } },
  razorpay: { name: 'Razorpay', purpose: 'Customer payments', labels: { keyId: 'Key ID', keySecret: 'Key secret' } },
  razorpayx: { name: 'RazorpayX', purpose: 'Engineer payouts', labels: { key: 'Key', secret: 'Secret' } },
  google_maps: { name: 'Google Maps', purpose: 'Geo, routing, maps', labels: { apiKey: 'API key' } },
  fcm: { name: 'Firebase (FCM)', purpose: 'Push notifications', labels: { serviceAccount: 'Service account JSON' } },
  msg91: {
    name: 'WhatsApp OTP',
    purpose: 'Login OTP via WhatsApp (Meta Cloud API)',
    labels: {
      provider: 'Provider (default: whatsapp)',
      accessToken: 'WhatsApp access token',
      phoneNumberId: 'Phone number ID',
      otpTemplate: 'OTP template name (e.g. servora_otp)',
      lang: 'Template language (e.g. en)',
    },
  },
  s3: {
    name: 'Cloudflare R2',
    purpose: 'File storage (S3-compatible)',
    labels: {
      accessKeyId: 'Access key id',
      secret: 'Secret access key',
      bucket: 'Bucket name',
      endpoint: 'S3 endpoint (R2: https://<account-id>.r2.cloudflarestorage.com)',
      region: "Region (R2: 'auto')",
    },
  },
  email: { name: 'Email (SES / SendGrid)', purpose: 'Invoices & receipts', labels: { sesRegion: 'SES region', sendgridApiKey: 'SendGrid key' } },
  sentry: { name: 'Sentry', purpose: 'Error monitoring', labels: { dsn: 'DSN' } },
};

/** Friendly label for a provider's field (falls back to the raw field name). */
export function labelFor(provider: string, field: string): string {
  return INTEGRATION_META[provider]?.labels[field] ?? field;
}

/**
 * Decorate a live backend integrations response (provider + fields[{field,set}],
 * no display text) with names/purposes/labels from INTEGRATION_META.
 */
export function decorateIntegrations(
  rows: Array<{ provider: string; enabled: boolean; status: Integration['status']; fields: { field: string; set: boolean }[] }>,
): Integration[] {
  return rows.map((r) => {
    const meta = INTEGRATION_META[r.provider];
    return {
      provider: r.provider,
      name: meta?.name ?? r.provider,
      purpose: meta?.purpose ?? '',
      status: r.status,
      enabled: r.enabled,
      fields: r.fields.map((field) => ({ field: field.field, label: labelFor(r.provider, field.field), set: field.set })),
    };
  });
}

/** Build a mock card from META + a fixed demo state. */
function mock(provider: string, status: Integration['status'], enabled: boolean, setFields: string[] = []): Integration {
  const meta = INTEGRATION_META[provider];
  return {
    provider,
    name: meta.name,
    purpose: meta.purpose,
    status,
    enabled,
    fields: Object.entries(meta.labels).map(([field, label]) => ({ field, label, set: setFields.includes(field) })),
  };
}

export const mockIntegrations: Integration[] = [
  mock('surepass', 'connected', true, ['token', 'baseUrl']),
  mock('razorpay', 'not_set', false),
  mock('razorpayx', 'not_set', false),
  mock('google_maps', 'not_set', false),
  mock('fcm', 'not_set', false),
  mock('msg91', 'not_set', false),
  mock('s3', 'not_set', false),
  mock('email', 'not_set', false),
  mock('sentry', 'not_set', false),
];
