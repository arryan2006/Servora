import { Inject, Injectable } from '@nestjs/common';
import { randomInt, timingSafeEqual } from 'node:crypto';
import type { Redis } from 'ioredis';

import { CryptoService } from '../../crypto/crypto.service';
import { REDIS_CLIENT } from '../../redis/redis.constants';

const TTL_SEC = 10 * 60;
const MAX_ATTEMPTS = 5;
const REQUEST_WINDOW_SEC = 60;
const MAX_REQUESTS_PER_WINDOW = 3;
const VERIFIED_TTL_SEC = 30 * 60; // window to complete registration after verifying

/**
 * Email OTP store (Redis), mirroring the login OTP store: hashed, single-use,
 * rate-limited codes keyed by the email blind-index. After a successful verify a
 * short-lived "verified" marker is set so registration can confirm the email was
 * proven before creating a business account.
 */
@Injectable()
export class EmailOtpStore {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly crypto: CryptoService,
  ) {}

  private norm(email: string) {
    return email.trim().toLowerCase();
  }
  private codeKey(email: string) {
    return `email-otp:${this.crypto.blindIndex(this.norm(email))}`;
  }
  private reqKey(email: string) {
    return `email-otp-req:${this.crypto.blindIndex(this.norm(email))}`;
  }
  private verifiedKey(email: string) {
    return `email-verified:${this.crypto.blindIndex(this.norm(email))}`;
  }
  private hash(email: string, code: string) {
    return this.crypto.blindIndex(`email-otp:${this.norm(email)}:${code}`);
  }

  async issue(email: string): Promise<string> {
    const reqs = await this.redis.incr(this.reqKey(email));
    if (reqs === 1) await this.redis.expire(this.reqKey(email), REQUEST_WINDOW_SEC);
    if (reqs > MAX_REQUESTS_PER_WINDOW) {
      throw new Error('Too many OTP requests — please wait a minute');
    }
    const code = randomInt(100000, 1000000).toString(); // 6-digit
    await this.redis.set(
      this.codeKey(email),
      JSON.stringify({ hash: this.hash(email, code), attempts: 0 }),
      'EX',
      TTL_SEC,
    );
    return code;
  }

  async verify(email: string, code: string): Promise<boolean> {
    const key = this.codeKey(email);
    const raw = await this.redis.get(key);
    if (!raw) return false;
    const entry = JSON.parse(raw) as { hash: string; attempts: number };
    if (entry.attempts >= MAX_ATTEMPTS) {
      await this.redis.del(key);
      return false;
    }
    const expected = Buffer.from(entry.hash);
    const actual = Buffer.from(this.hash(email, code));
    const ok = expected.length === actual.length && timingSafeEqual(expected, actual);
    if (!ok) {
      await this.redis.set(
        key,
        JSON.stringify({ hash: entry.hash, attempts: entry.attempts + 1 }),
        'KEEPTTL',
      );
      return false;
    }
    await this.redis.del(key);
    await this.redis.set(this.verifiedKey(email), '1', 'EX', VERIFIED_TTL_SEC);
    return true;
  }

  /** True if this email was OTP-verified within the recent window. */
  async isVerified(email: string): Promise<boolean> {
    return (await this.redis.get(this.verifiedKey(email))) === '1';
  }
}
