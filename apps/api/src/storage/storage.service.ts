import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import { IntegrationsConfigService } from '../config/integrations-config.service';

export interface PresignedUpload {
  key: string;
  uploadUrl: string; // PUT here (private object; not publicly readable)
  expiresIn: number;
  mock: boolean;
}

/** Proof photos / KYC docs only (§A5). */
const ALLOWED_CONTENT_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const READ_URL_TTL_SEC = 300;

/**
 * S3 storage (§A5/§12). Uploads are validated (type + size), stored in a
 * PRIVATE bucket (no public ACL), and served only via short-lived signed URLs.
 * Keys are server-generated and namespaced; callers reference the returned
 * key — never an arbitrary URL — which blocks SSRF / path traversal / object
 * takeover. With no S3 creds it falls back to a mock so dev works.
 */
@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  /** Cached S3 client + the config signature it was built from (so key rotation rebuilds it). */
  private cached?: { sig: string; client: S3Client; bucket: string };

  constructor(private readonly integrations: IntegrationsConfigService) {}

  /**
   * Resolve an S3-compatible client from current (DB-first, env-fallback) config.
   * Works with Cloudflare R2 / Backblaze B2 / MinIO / AWS — only the endpoint differs.
   * Returns null when unconfigured (callers fall back to mock).
   */
  private async client(): Promise<{ client: S3Client; bucket: string } | null> {
    const { values } = await this.integrations.getConfig('s3');
    const { accessKeyId, secret, bucket, endpoint, region } = values;
    if (!accessKeyId || !secret || !bucket) return null;

    const sig = `${endpoint ?? ''}|${region ?? ''}|${accessKeyId}|${bucket}`;
    if (this.cached?.sig === sig) {
      return { client: this.cached.client, bucket: this.cached.bucket };
    }
    const client = new S3Client({
      region: region || 'auto',
      ...(endpoint ? { endpoint, forcePathStyle: true } : {}),
      credentials: { accessKeyId, secretAccessKey: secret },
    });
    this.cached = { sig, client, bucket };
    return { client, bucket };
  }

  async createUploadUrl(
    prefix: string,
    fileName: string,
    contentType: string,
    sizeBytes?: number,
  ): Promise<PresignedUpload> {
    if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
      throw new BadRequestException(
        `Unsupported content type. Allowed: ${[...ALLOWED_CONTENT_TYPES].join(', ')}`,
      );
    }
    if (sizeBytes !== undefined && (sizeBytes <= 0 || sizeBytes > MAX_BYTES)) {
      throw new BadRequestException(`File too large (max ${MAX_BYTES} bytes)`);
    }

    const ext = extFor(contentType);
    const key = `${normalizePrefix(prefix)}/${randomUUID()}${ext}`;
    const s3 = await this.client();

    if (!s3) {
      this.logger.warn('S3 not configured — returning mock upload URL');
      return {
        key,
        uploadUrl: `https://mock-s3.local/${key}?mockUpload=true`,
        expiresIn: READ_URL_TTL_SEC,
        mock: true,
      };
    }
    // Real presigned PUT to a PRIVATE object. Size is enforced server-side above
    // before issuing the URL (a content-length-range condition needs presigned
    // POST; documented as a later refinement).
    const uploadUrl = await getSignedUrl(
      s3.client,
      new PutObjectCommand({ Bucket: s3.bucket, Key: key, ContentType: contentType }),
      { expiresIn: READ_URL_TTL_SEC },
    );
    return { key, uploadUrl, expiresIn: READ_URL_TTL_SEC, mock: false };
  }

  /** Validate a key is within the expected namespace (anti-traversal/SSRF). */
  assertKeyInPrefix(key: string, prefix: string): void {
    const want = `${normalizePrefix(prefix)}/`;
    if (!key.startsWith(want) || key.includes('..')) {
      throw new BadRequestException('Invalid storage key');
    }
  }

  /** Short-lived signed GET URL for a private object (§A5). */
  async signedReadUrl(key: string): Promise<string> {
    const s3 = await this.client();
    if (!s3) {
      return `https://mock-s3.local/${key}?sig=mock&expires=${READ_URL_TTL_SEC}`;
    }
    return getSignedUrl(
      s3.client,
      new GetObjectCommand({ Bucket: s3.bucket, Key: key }),
      { expiresIn: READ_URL_TTL_SEC },
    );
  }
}

function extFor(contentType: string): string {
  switch (contentType) {
    case 'image/jpeg':
      return '.jpg';
    case 'image/png':
      return '.png';
    case 'image/webp':
      return '.webp';
    case 'application/pdf':
      return '.pdf';
    default:
      return '';
  }
}

function normalizePrefix(prefix: string): string {
  // Only allow safe path segments — blocks traversal in caller-supplied ids.
  return prefix.replace(/[^a-zA-Z0-9/_-]/g, '').replace(/\.\.+/g, '');
}
