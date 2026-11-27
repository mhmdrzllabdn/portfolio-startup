import { NextRequest, NextResponse } from "next/server";
import { validateContactForm } from "@/lib/validation";

// Bounded in-memory rate limiting store
const ipRequestTimestamps = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 2000;
const MAX_BODY_SIZE_BYTES = 16 * 1024; // 16 KB
const FORBIDDEN_PROTO_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const ALLOWED_BODY_KEYS = new Set([
  "name",
  "email",
  "subject",
  "message",
  "website_trap",
]);

const API_SECURITY_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

/**
 * Extract client IP prioritizing platform-verified headers (Vercel Edge) and bounding length
 */
function getClientIp(request: NextRequest): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for");
  if (vercelIp) {
    const ip = vercelIp.split(",")[0]?.trim();
    if (ip) return ip.slice(0, 64);
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp.slice(0, 64);
  }

  return "127.0.0.1";
}

function pruneExpiredIps(now: number) {
  for (const [key, times] of ipRequestTimestamps.entries()) {
    const active = times.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipRequestTimestamps.delete(key);
    } else {
      ipRequestTimestamps.set(key, active);
    }
  }
  if (ipRequestTimestamps.size >= MAX_TRACKED_IPS) {
    const oldestKey = ipRequestTimestamps.keys().next().value;
    if (oldestKey !== undefined) {
      ipRequestTimestamps.delete(oldestKey);
    }
  }
}

/**
 * Strict same-origin / CSRF guard for JSON POST endpoint.
 * In production, requires Origin or Referer to be present and match expected Host.
 */
function isAllowedOrigin(request: NextRequest): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return false;
  }

  const expectedHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  if (!expectedHost) {
    return false;
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return originHost === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      return refererHost === expectedHost;
    } catch {
      return false;
    }
  }

  // Require Origin or Referer in production to prevent missing-header CSRF bypass
  const isLocalHost =
    expectedHost.startsWith("localhost:") ||
    expectedHost.startsWith("127.0.0.1:") ||
    expectedHost === "localhost" ||
    expectedHost === "127.0.0.1";

  return process.env.NODE_ENV !== "production" && isLocalHost;
}

/**
 * Stream-based body reader that aborts immediately if chunked stream exceeds maxBytes.
 * Prevents V8 heap OOM via unbounded Transfer-Encoding: chunked payloads.
 */
async function readBodyWithLimit(
  request: NextRequest,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; status: 413 | 400 }> {
  if (!request.body) {
    return { ok: true, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel();
          return { ok: false, status: 413 };
        }
        chunks.push(value);
      }
    }
  } catch {
    return { ok: false, status: 400 };
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return {
    ok: true,
    text: new TextDecoder("utf-8", { fatal: false }).decode(merged),
  };
}

export async function POST(request: NextRequest) {
  try {
    // 1. Strict CSRF / Same-Origin verification
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        {
          success: false,
          message: "Cross-origin request rejected.",
        },
        { status: 403, headers: API_SECURITY_HEADERS }
      );
    }

    // 2. Enforce JSON content type (blocks cross-site HTML form posts)
    const contentType = request.headers.get("content-type")?.toLowerCase() || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          message: "Content-Type must be application/json.",
        },
        { status: 415, headers: API_SECURITY_HEADERS }
      );
    }

    // 3. Fast header-based payload size check
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload is too large.",
        },
        { status: 413, headers: API_SECURITY_HEADERS }
      );
    }

    // 4. Bounded per-IP rate limiting
    const ip = getClientIp(request);
    const now = Date.now();
    if (ipRequestTimestamps.size >= MAX_TRACKED_IPS) {
      pruneExpiredIps(now);
    }

    const timestamps = ipRequestTimestamps.get(ip) || [];
    const recentTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

    if (recentTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait 1 minute before trying again.",
        },
        {
          status: 429,
          headers: {
            ...API_SECURITY_HEADERS,
            "Retry-After": "60",
          },
        }
      );
    }

    recentTimestamps.push(now);
    ipRequestTimestamps.set(ip, recentTimestamps);

    // 5. Stream-bounded body read (prevents chunked OOM)
    const bodyResult = await readBodyWithLimit(request, MAX_BODY_SIZE_BYTES);
    if (!bodyResult.ok) {
      return NextResponse.json(
        {
          success: false,
          message:
            bodyResult.status === 413
              ? "Request payload is too large."
              : "Malformed request stream.",
        },
        { status: bodyResult.status, headers: API_SECURITY_HEADERS }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(bodyResult.text);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON payload.",
        },
        { status: 400, headers: API_SECURITY_HEADERS }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request payload.",
        },
        { status: 400, headers: API_SECURITY_HEADERS }
      );
    }

    // 6. Prototype-pollution & unexpected property guard using null-prototype record
    const rawRecord = parsed as Record<string, unknown>;
    const ownKeys = Object.getOwnPropertyNames(rawRecord);
    if (ownKeys.length > 10) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many fields in request payload.",
        },
        { status: 400, headers: API_SECURITY_HEADERS }
      );
    }

    const safeBody: Record<string, unknown> = Object.create(null);
    for (const key of ownKeys) {
      if (FORBIDDEN_PROTO_KEYS.has(key) || !ALLOWED_BODY_KEYS.has(key)) {
        return NextResponse.json(
          {
            success: false,
            message: "Unexpected field in request payload.",
          },
          { status: 400, headers: API_SECURITY_HEADERS }
        );
      }
      safeBody[key] = rawRecord[key];
    }

    // 7. Server-side honeypot spam check
    if (
      typeof safeBody.website_trap === "string" &&
      safeBody.website_trap.trim().length > 0
    ) {
      return NextResponse.json(
        {
          success: true,
          message: "Message received successfully.",
        },
        { status: 200, headers: API_SECURITY_HEADERS }
      );
    }

    // 8. Strict server-side field, length, Unicode BiDi, & header-injection validation
    const { isValid, errors } = validateContactForm(safeBody);

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please review your form inputs.",
          errors,
        },
        { status: 400, headers: API_SECURITY_HEADERS }
      );
    }

    const cleanName = (safeBody.name as string).normalize("NFKC").trim();
    const cleanEmail = (safeBody.email as string).trim().toLowerCase();
    const cleanSubject = (safeBody.subject as string).normalize("NFKC").trim();
    const cleanMessage = (safeBody.message as string).normalize("NFKC").trim();

    // 9. Parameterized insert with keyed HMAC-SHA256 IP hash (prevents IPv4 rainbow-table reversal)
    if (process.env.DATABASE_URL) {
      try {
        const crypto = await import("crypto");
        const hmacSecret =
          process.env.IP_HASH_SALT ||
          process.env.ADMIN_SECRET_TOKEN ||
          process.env.DATABASE_URL;
        const ipHash = crypto
          .createHmac("sha256", hmacSecret)
          .update(ip)
          .digest("hex")
          .slice(0, 32);

        const pool = (await import("@/lib/db")).default;
        await pool.query(
          `INSERT INTO contact_messages (name, email, subject, message, status, ip_hash)
           VALUES ($1, $2, $3, $4, 'new', $5)`,
          [cleanName, cleanEmail, cleanSubject, cleanMessage, ipHash]
        );
      } catch (dbErr) {
        const code =
          dbErr && typeof dbErr === "object" && "code" in dbErr
            ? String((dbErr as { code?: unknown }).code)
            : "DB_ERR";
        console.warn(`[contact-api] Database write skipped (${code}).`);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your message has been sent successfully. I will get back to you promptly.",
      },
      { status: 200, headers: API_SECURITY_HEADERS }
    );
  } catch (error) {
    const errMsg = error instanceof Error ? error.name : "UnexpectedError";
    console.error(`[contact-api] Unhandled error (${errMsg}).`);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while processing your message.",
      },
      { status: 500, headers: API_SECURITY_HEADERS }
    );
  }
}
