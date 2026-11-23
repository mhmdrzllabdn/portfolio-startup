import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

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
 * Constant-time string comparison safe for Edge Runtime
 */
function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

/**
 * Build strict nonce-based Content-Security-Policy header
 * - Production: removes both 'unsafe-inline' and 'unsafe-eval' from script-src
 * - Development: permits 'unsafe-eval' only for Next.js Fast Refresh / dev tooling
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
 * Security & Access Control Middleware
 * - Issues per-request cryptographic nonce CSP headers for XSS defense-in-depth
 * - Enforces server-verified token authorization for administrative pathways (fail-closed)
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const nonce = generateNonce();
  const cspHeader = buildCspHeader(nonce);

  // Protect administrative routes and APIs (fail-closed)
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const adminSecret = process.env.ADMIN_SECRET_TOKEN;
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;
    const sessionToken = request.cookies.get("session_token")?.value?.trim();
    const candidateToken = bearerToken || sessionToken || "";

    const isAuthenticated =
      Boolean(adminSecret && adminSecret.length >= 32 && candidateToken) &&
      timingSafeEqualStr(candidateToken, adminSecret as string);

    if (!isAuthenticated) {
      if (pathname.startsWith("/api/")) {
        const forbiddenRes = NextResponse.json(
          {
            success: false,
            error: "Forbidden",
            message: "Access denied. Valid administrative credentials are required.",
          },
          { status: 403 }
        );
        forbiddenRes.headers.set("Content-Security-Policy", cspHeader);
        return forbiddenRes;
      }

      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("error", "unauthorized");
      const redirectRes = NextResponse.redirect(url);
      redirectRes.headers.set("Content-Security-Policy", cspHeader);
      return redirectRes;
    }
  }

  // Forward nonce & CSP on request headers so Next.js injects nonce onto framework scripts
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
