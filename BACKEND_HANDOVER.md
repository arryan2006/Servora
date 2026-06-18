# Servora Backend — Handover ("Make it Real")

This document is for the team taking the **Servora backend** (`apps/api`) from a
fully-working **mocked** state to **production with real integrations**.

It is the single source of truth for *where to start* and *exactly where to plug in*
real providers. For pure local setup (install, Docker, run), see
[ONBOARDING.md](ONBOARDING.md) §4 — this doc references it and does not repeat it.

---

## 1. Current state — what's done, what's left

**Done (shipped & verified):**
- 18 domain modules (`apps/api/src/modules/*`): auth, users, customers, engineers,
  catalog, bookings, dispatch, tracking, otp, payments, payouts, ratings, coupons,
  incentives, disputes, notifications, kyc, admin.
- 24 Prisma models (`apps/api/prisma/schema.prisma`), 4 migrations, a seed.
- Full security layer: field encryption + KMS rotation, blind-index search,
  refresh-token rotation with reuse detection, anti-replay, idempotency, RBAC
  (incl. `super_admin`), helmet/CSP, throttler, pino redaction, audit log.
- 13 test specs (`apps/api/test/*.spec.ts`) — all green; `nest build` clean.
- Realtime (Socket.IO `/dispatch` + `/tracking`), BullMQ queues (`dispatch`, `payouts`).

**Left to do (this team):**
1. Stand up production infra (managed Postgres+PostGIS, Redis, AWS KMS).
2. Provide real provider keys (Razorpay, RazorpayX, Surepass, S3, FCM, MSG91, Email).
3. Replace each provider's **mock branch** with the real API call (seams listed in §4).
4. Close the known gaps in §7.

> The backend **boots and runs end-to-end today with zero external keys** — every
> provider auto-falls-back to a mock. So you can run it on day 1 and convert one
> provider at a time without breaking anything.

---

## 2. Where to start — Day 1 checklist

```bash
# from repo root
pnpm install
pnpm db:up                                   # Postgres(:5433)+Redis(:6380) via docker
cp apps/api/.env.example apps/api/.env        # defaults already point at the docker infra
pnpm --filter @servora/api exec prisma migrate deploy
pnpm --filter @servora/api exec prisma db seed
pnpm api:dev                                  # http://localhost:3000
```

Then:
- Open **Swagger**: `http://localhost:3000/api/docs` (API prefix `/api/v1`).
- Log in with a seeded account (password for all: **`Servora@123`**):
  `super@servora.io` (super_admin), `admin@servora.io`, `rohit@eng.example` (engineer),
  `ops@acme.example` (customer).
- Run the tests: `pnpm --filter @servora/api test`.

Full detail (Docker ports, troubleshooting, seed accounts) → [ONBOARDING.md](ONBOARDING.md) §4.

---

## 3. Architecture map (so you know where things live)

| Area | Where | Notes |
|------|-------|-------|
| Bootstrap | `src/main.ts` | helmet + HSTS, CORS **allowlist** (never `*`), global `ValidationPipe` (whitelist+transform), `rawBody:true` (Razorpay webhook sig), `/api/v1` prefix, Swagger at `/api/docs`, HTTPS enforce in prod |
| Global guards (in order) | `src/app.module.ts` | **Throttler → JwtAuth → Roles → AntiReplay → Idempotency**; `@Public()` bypasses auth, `@Roles()` for RBAC |
| Env validation | `src/config/env.schema.ts` | Zod schema — app refuses to boot with bad/missing required env |
| Crypto / KMS | `src/crypto/*` | AES-256-GCM field enc, blind-index HMAC, versioned keys + rotation; `local` vs `aws` provider |
| Realtime | `src/modules/dispatch/dispatch.gateway.ts` (`/dispatch`), `src/modules/tracking/tracking.gateway.ts` (`/tracking`) | JWT in handshake; job offers + live location |
| Jobs (BullMQ) | `src/jobs/*` | `dispatch` queue → offer-timeout reassign; `payouts` queue → RazorpayX release |
| Geo matching | `src/redis/geo.service.ts` | Redis GEO sorted set; expanding-radius nearby search; degrades gracefully if Redis down |
| Observability | `src/observability/*`, `src/common/logging.config.ts` | Sentry (opt-in, PII-scrubbed), pino with redaction + correlation IDs |
| Integration key resolver | `src/config/integrations-config.service.ts` | **DB-first (encrypted) → env fallback**; 30s cache |
| Admin integrations | `src/modules/admin/integrations.service.ts` | save/toggle/test keys; masked, write-only; audit-logged |

---

## 4. ⭐ The mock → real seam (core of the handover)

**How keys are resolved** (`src/config/integrations-config.service.ts`): for each
provider, `getConfig(provider)` returns `{ enabled, values }` where each field is taken
from the **DB (encrypted via KMS)** if set, otherwise from the **env var**. Cache TTL
30s; admin saves invalidate it. So you can supply keys **either** via env **or** the
Admin → Integrations UI (preferred — encrypted, hot-swappable, audited).

Each provider client checks those resolved values and **branches to a mock when unset**.
To go live for a provider: (a) supply its keys, (b) replace the mock branch with the
real call, (c) verify the `mock:true` flag disappears from responses / the action
actually happens.

| Provider | Client file & decision line | Mock returns | Implement (real) | Keys (env → DB field) |
|----------|------------------------------|--------------|------------------|------------------------|
| **Razorpay** (payments) | `modules/payments/razorpay.client.ts:57-61` (`!keyId\|\|!keySecret`) | `order_mock_*`, `pay_mock_*`; webhook sig always `true` | POST `api.razorpay.com/v1/orders` with `payment_capture:0` (authorize at booking) → `/payments/{id}/capture` (at completion) → `/payments/{id}/refund`; real HMAC-SHA256 webhook verify | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` → `keyId`,`keySecret` (+`webhookSecret`) |
| **Payouts** | `modules/payouts/payouts.service.ts` (`PAYOUT_PROVIDER`) | — | ✅ **Manual mode is DEFAULT & DONE** — payouts stay `pending`; super-admin marks each paid with a UTR (`POST /payouts/:id/mark-paid`). No company needed. RazorpayX path still available via `PAYOUT_PROVIDER=razorpayx` + keys (needs a registered business). | `PAYOUT_PROVIDER` (`manual`\|`razorpayx`); `RAZORPAYX_KEY/SECRET` only for razorpayx |
| **Surepass** (KYC) | `modules/kyc/surepass.client.ts:133-135` → throws `NoSurepassTokenError`, `withFallback` uses `MockSurepassClient` | format-valid mock for GSTIN/PAN/Aadhaar(OTP `123456`)/Bank | real POST to `kyc-api.surepass.io` GSTIN/PAN/Aadhaar-v2/Bank endpoints — **confirm exact paths on the Surepass dashboard** | `SUREPASS_TOKEN`, `SUREPASS_BASE_URL` → `token`,`baseUrl` |
| **Object storage** (proof/KYC docs) | `storage/storage.service.ts` (mock when `!accessKeyId\|\|!secret\|\|!bucket`) | `https://mock-s3.local/...?mockUpload=true` | ✅ **DONE** — real presigned PUT/GET via AWS SDK v3, **S3-compatible** (Cloudflare R2 / B2 / MinIO / AWS) via `S3_ENDPOINT`. Just supply keys. | `AWS_ACCESS_KEY_ID`, `AWS_SECRET`, `S3_BUCKET`, `S3_ENDPOINT` (R2: `https://<acct>.r2.cloudflarestorage.com`), `S3_REGION=auto` |
| **FCM** (push) | `modules/notifications/notifications.service.ts:54-63` (`!enabled&&!configured`) | logs `[mock push]`, marks `sent` | Firebase Admin SDK → send to device tokens after the configured-check | `FCM_SERVICE_ACCOUNT` (JSON) → `serviceAccount` |
| **Email** (SES/SendGrid) | same file/line as FCM (email channel) | logs `[mock email]`, marks `sent` | SES `sendEmail()` or SendGrid `send()` | `SES_REGION`, `SENDGRID_API_KEY` → `sesRegion`,`sendgridApiKey` |
| **WhatsApp OTP** (login) | `modules/notifications/messaging.client.ts` + `auth.service.ts requestOtp` | ⚠️ **TEMP fallback**: while no provider is configured, `otp/request` returns the code in the response (`delivered:false`, `devCode`) so OTP login works without WhatsApp. **Auto-disables** once WhatsApp is configured (code is then sent, never returned). | ✅ **DONE** — Meta Cloud API auth-template send; provider-agnostic (`OTP_PROVIDER`). Supply WABA token + template to go live. | `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_OTP_TEMPLATE`, `WHATSAPP_TEMPLATE_LANG` (slot enum: `msg91`) |
| **Google Maps** (ETA/dist) | configured in `integrations-config.service.ts` but **unused** — dispatch uses Redis GEO | rough distance/ETA (≈30 km/h) | *optional*: Directions / Distance-Matrix API for accurate ETA in `modules/dispatch/*` | `GOOGLE_MAPS_API_KEY` → `apiKey` |

**Quick grep for the seams:**
```
razorpay.client.ts:57-61      if (!keyId || !keySecret) → mock
razorpayx.client.ts:41-47     if (!key || !secret) → mock
surepass.client.ts:133-135    if (!token) throw NoSurepassTokenError → withFallback → MockSurepassClient
storage.service.ts:55         if (!accessKeyId || !bucket) → mock
notifications.service.ts:54-63 if (!enabled && !configured) → log only   (FCM / SMS / email)
auth.service.ts:123           "Phase 2: log instead of sending via MSG91"
```

---

## 5. Production infrastructure checklist

- **KMS (required for prod):** set `KMS_PROVIDER=aws`, `KMS_AWS_KEY_ID` (CMK ARN/id),
  `AWS_REGION`. IAM role needs `kms:GenerateDataKey` + `kms:Decrypt` on the CMK.
  Do **NOT** set `INTEGRATIONS_ENCRYPTION_KEY` in prod (dev convenience only). Ensure
  `.keys/` is never committed (already git-ignored). Code: `src/crypto/*`.
- **Database:** managed **Postgres 16 with PostGIS**. Apply schema with
  `prisma migrate deploy` (never `migrate dev` in prod). Seeding optional in prod.
- **Redis:** managed Redis for BullMQ queues + geo matching.
- **Required boot env:** `DATABASE_URL`, `REDIS_URL`, `JWT_ACCESS_SECRET`,
  `JWT_REFRESH_SECRET` (long random strings — rotate the dev defaults!), `CORS_ORIGINS`
  (comma-separated allowlist, no `*`), `NODE_ENV=production`. Optional tuning:
  `THROTTLE_TTL_MS`, `THROTTLE_LIMIT`, `PORT`.
- **Observability:** set `SENTRY_DSN` (opt-in; PII already scrubbed in `beforeSend`).
- **Process topology:** run the API web process **and** a separate BullMQ worker
  process; scale workers horizontally. ⚠️ The throttler is currently **in-memory per
  instance** (see comment in `src/app.module.ts`) — move it to a Redis store before
  running multiple API instances.

Full env reference with comments: `apps/api/.env.example`.

---

## 6. How real keys get configured at runtime

Two supported ways (resolver: `src/config/integrations-config.service.ts`):

1. **Env vars** — the fallback. Good for CI/infra-as-code. See `.env.example`.
2. **Admin → Integrations UI** (preferred) — log in as `super_admin`, open
   **Integrations**, paste keys. Stored **encrypted in DB** (KMS-backed), **masked &
   write-only** (full values never returned after save — §A8), **hot-swappable**
   (30s cache), and every change is **audit-logged**.

DB value wins over env when both are set.

---

## 7. Known gaps / TODOs to close

- **Integration "Test" is a stub** — currently a configured-check only; real
  provider ping is a `TODO` in `src/modules/admin/integrations.service.ts` (~line 120).
- **Throttler in-memory** → move to Redis store for multi-instance (`src/app.module.ts`).
- **Surepass endpoint paths** must be confirmed against the live Surepass dashboard
  before go-live (`src/modules/kyc/surepass.client.ts`).
- **Google Maps** wired into config but unused — ETA still uses rough Redis distance.

---

## 8. Testing & verification

- Unit/integration: `pnpm --filter @servora/api test` — 13 specs including crypto
  round-trips, KMS rotation, OTP, payouts commission math, RBAC/ownership guards,
  anti-replay, **Razorpay webhook signature**, dispatch ranking, integrations admin.
- Build: `pnpm --filter @servora/api build` (`nest build`).
- Manual: Swagger `/api/docs`.
- **Per-provider go-live check:** supply the key → run that provider's flow (e.g.
  create a booking → check the payment order is real, not `order_mock_*`; the
  `mock:true` flag in responses should disappear). Use Admin "Test" once §7's real
  ping is implemented.

---

## 9. Security must-reads

Read `SECURITY.md` Part A before touching auth, crypto, or payments. Implemented
controls you must preserve:
- Field encryption (AES-256-GCM) + **KMS key rotation** (per-record keyId).
- **Blind-index** HMAC for searchable encrypted fields (email/phone/GSTIN).
- **Refresh-token rotation** with session families + **reuse detection**.
- **Anti-replay** (timestamp+nonce+HMAC) and **idempotency keys**.
- Central **audit log**; pino **redaction**; Sentry **PII scrubbing**.
- **No secrets in git** — keys only via env or the encrypted Integrations store.

---

## 10. Suggested phased rollout

1. **Infra up (mocks still on):** provision Postgres+PostGIS, Redis, AWS KMS; set
   required boot env + `KMS_PROVIDER=aws`; deploy; confirm health + Swagger.
2. **Revenue path:** Razorpay + RazorpayX real → booking authorize/capture + payouts.
3. **Trust path:** Surepass KYC + S3 storage (proof photos / KYC docs).
4. **Comms:** FCM push + MSG91 OTP + Email (SES/SendGrid).
5. **Polish:** Google Maps ETA + close all §7 TODOs (incl. Redis throttler store).

Each phase = supply keys → replace the mock branch (§4) → verify the flow → ship.

---

Questions on intent/scope: project owner **aman@wellnessextract.com**.
