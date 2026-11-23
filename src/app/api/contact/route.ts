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
  // Evict oldest entry if still at capacity
  if (ipRequestTimestamps.size >= MAX_TRACKED_IPS) {
    const oldestKey = ipRequestTimestamps.keys().next().value;
    if (oldestKey !== undefined) {
      ipRequestTimestamps.delete(oldestKey);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload is too large.",
        },
        { status: 413 }
      );
    }

    const ip = getClientIp(request);

    // Rate limiting check with bounded memory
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

    const body = await request.json();

    // Honeypot spam check
    if (body.website_trap) {
      return NextResponse.json({
        success: true,
        message: "Message received successfully.",
      });
    }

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

    // Insert record into PostgreSQL contact_messages table if configured
    try {
      const crypto = await import("crypto");
      const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 32);

      const pool = (await import("@/lib/db")).default;
      await pool.query(
        `INSERT INTO contact_messages (name, email, subject, message, status, ip_hash)
         VALUES ($1, $2, $3, $4, 'new', $5)`,
        [body.name.trim(), body.email.trim(), body.subject.trim(), body.message.trim(), ipHash]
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
