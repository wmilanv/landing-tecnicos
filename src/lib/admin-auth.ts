import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "st_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// In-memory rate limiter (protects against brute force and event flooding)
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const current = rateLimitBuckets.get(key);

  // Periodic cleanup to avoid memory growth
  if (rateLimitBuckets.size > 2000) {
    for (const [k, v] of rateLimitBuckets.entries()) {
      if (v.resetAt <= now) rateLimitBuckets.delete(k);
    }
  }

  if (!current || current.resetAt <= now) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return request.headers.get("x-real-ip")?.trim().slice(0, 64) || "local";
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) {
    // Allow same-origin requests without Origin header only if Sec-Fetch-Site is same-origin/none
    const secFetch = request.headers.get("sec-fetch-site");
    return !secFetch || secFetch === "same-origin" || secFetch === "none";
  }

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function getConfiguredPassword(): string | null {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length >= 8) {
    return envPass;
  }
  // Fail-closed in production/Vercel if ADMIN_PASSWORD is not explicitly set
  if (process.env.NODE_ENV === "production" || process.env.VERCEL === "1") {
    return null;
  }
  return null;
}

function getSessionSecret(): string | null {
  const secret =
    process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_PASSWORD?.trim();
  if (!secret || secret.length < 8) return null;
  return crypto
    .createHash("sha256")
    .update(`st-admin-key:${secret}`)
    .digest("hex");
}

export function isAdminConfigured(): boolean {
  return getConfiguredPassword() !== null && getSessionSecret() !== null;
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = getConfiguredPassword();
  if (!configured || !candidate) return false;

  // Constant-time comparison via SHA-256 digests to avoid length/timing leaks
  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expStr, nonce, providedSig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp <= Date.now() || !nonce || !providedSig) {
    return false;
  }

  const payload = `${expStr}.${nonce}`;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function shouldUseSecureCookie(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto === "https") return true;
  if (process.env.VERCEL === "1") return true;
  return request.url.startsWith("https://");
}
