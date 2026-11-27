import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ALLOWED_PUBLIC_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const ALLOWED_CONTACT_METHODS = new Set(["POST", "OPTIONS"]);

/**
 * Generate a cryptographically secure 128-bit base64 nonce (Edge Runtime compatible)
 */
function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Constant-time, length-hiding token verification via SHA-256 digests (Edge Runtime compatible).
 * Prevents both byte-by-byte timing attacks and secret-length oracle side-channels.
 */
async function timingSafeTokenVerify(
  candidate: string,
  secret: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const candidateBytes = encoder.encode(candidate);
  const secretBytes = encoder.encode(secret);

  const [candidateDigest, secretDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", candidateBytes),
    crypto.subtle.digest("SHA-256", secretBytes),
  ]);

  const a = new Uint8Array(candidateDigest);
  const b = new Uint8Array(secretDigest);

  // Include byte-length equality bitwise without early branching
  let diff = candidateBytes.byteLength ^ secretBytes.byteLength;
  for (let i = 0; i < 32; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

/**
 * Build strict nonce-based Content-Security-Policy header
 */
function buildCspHeader(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  const scriptSrc = isDev
    ? `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`
    : `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`;

  const directives = [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https:",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ];

  return directives.join("; ");
}

/**
 * Full-System Security & Access Control Middleware
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method.toUpperCase();
  const nonce = generateNonce();
  const cspHeader = buildCspHeader(nonce);

  // 1. Block dangerous / unexpected HTTP verbs early (TRACE, TRACK, PUT, DELETE, PATCH, etc.)
  const isContactEndpoint = pathname === "/api/contact";
  const isAdminRoute =
    pathname.startsWith("/admin") || pathname.startsWith("/api/admin");

  if (!isAdminRoute) {
    const allowed = isContactEndpoint
      ? ALLOWED_CONTACT_METHODS
      : ALLOWED_PUBLIC_METHODS;
    if (!allowed.has(method)) {
      const methodRes = NextResponse.json(
        { success: false, error: "Method Not Allowed" },
        {
          status: 405,
          headers: {
            Allow: Array.from(allowed).join(", "),
            "Cache-Control": "no-store, max-age=0",
            "Content-Security-Policy": cspHeader,
          },
        }
      );
      return methodRes;
    }
  }

  // 2. Protect administrative routes and APIs (fail-closed + length-hiding SHA-256 constant-time verify)
  if (isAdminRoute) {
    const adminSecret = process.env.ADMIN_SECRET_TOKEN;
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;
    const sessionToken = request.cookies.get("session_token")?.value?.trim();
    const candidateToken = bearerToken || sessionToken || "";

    const hasValidConfig = Boolean(
      adminSecret && adminSecret.length >= 32 && candidateToken.length > 0 && candidateToken.length <= 512
    );
    const isAuthenticated = hasValidConfig
      ? await timingSafeTokenVerify(candidateToken, adminSecret as string)
      : false;

    if (!isAuthenticated) {
      if (pathname.startsWith("/api/")) {
        const forbiddenRes = NextResponse.json(
          {
            success: false,
            error: "Forbidden",
            message: "Access denied. Valid administrative credentials are required.",
          },
          {
            status: 403,
            headers: {
              "Cache-Control": "no-store, max-age=0",
              "Content-Security-Policy": cspHeader,
            },
          }
        );
        return forbiddenRes;
      }

      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("error", "unauthorized");
      const redirectRes = NextResponse.redirect(url);
      redirectRes.headers.set("Content-Security-Policy", cspHeader);
      redirectRes.headers.set("Cache-Control", "no-store, max-age=0");
      return redirectRes;
    }
  }

  // 3. Forward nonce & CSP on request headers so Next.js injects nonce onto framework scripts
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  response.headers.set("Content-Security-Policy", cspHeader);

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
