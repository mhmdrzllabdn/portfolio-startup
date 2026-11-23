import { NextRequest, NextResponse } from "next/server";
import { validateContactForm } from "@/lib/validation";

// Bounded in-memory rate limiting store
const ipRequestTimestamps = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 2000;
const MAX_BODY_SIZE_BYTES = 16 * 1024; // 16 KB

function getClientIp(request: NextRequest): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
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
 * Same-origin / CSRF guard for JSON POST endpoint
 */
function isAllowedOrigin(request: NextRequest): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite === "cross-site") {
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

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return Boolean(expectedHost) && originHost === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      return Boolean(expectedHost) && refererHost === expectedHost;
    } catch {
      return false;
    }
  }

  // Allow non-browser same-origin / server-to-server JSON requests without Origin/Referer
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // 1. CSRF / Origin check
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        {
          success: false,
          message: "Cross-origin request rejected.",
        },
        { status: 403 }
      );
    }

    // 2. Enforce JSON content type (blocks simple cross-site HTML form posts)
    const contentType = request.headers.get("content-type")?.toLowerCase() || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          message: "Content-Type must be application/json.",
        },
        { status: 415 }
      );
    }

    // 3. Enforce payload size limit via header check
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload is too large.",
        },
        { status: 413 }
      );
    }

    // 4. Bounded rate limiting per client IP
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
        { status: 429 }
      );
    }

    recentTimestamps.push(now);
    ipRequestTimestamps.set(ip, recentTimestamps);

    // 5. Read raw body with strict byte-length guard (prevents chunked bypass)
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload is too large.",
        },
        { status: 413 }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON payload.",
        },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    const body = parsed as Record<string, unknown>;

    // 6. Server-side honeypot spam check
    if (typeof body.website_trap === "string" && body.website_trap.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Message received successfully.",
      });
    }

    // 7. Strict server-side field & header-injection validation
    const { isValid, errors } = validateContactForm(body);

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please review your form inputs.",
          errors,
        },
        { status: 400 }
      );
    }

    const cleanName = (body.name as string).trim();
    const cleanEmail = (body.email as string).trim();
    const cleanSubject = (body.subject as string).trim();
    const cleanMessage = (body.message as string).trim();

    // 8. Parameterized insert into PostgreSQL contact_messages table if configured
    try {
      const crypto = await import("crypto");
      const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 32);

      const pool = (await import("@/lib/db")).default;
      await pool.query(
        `INSERT INTO contact_messages (name, email, subject, message, status, ip_hash)
         VALUES ($1, $2, $3, $4, 'new', $5)`,
        [cleanName, cleanEmail, cleanSubject, cleanMessage, ipHash]
      );
    } catch (dbErr) {
      console.warn("Database storage warning (proceeding gracefully):", dbErr);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been sent successfully. I will get back to you promptly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while processing your message.",
      },
      { status: 500 }
    );
  }
}
