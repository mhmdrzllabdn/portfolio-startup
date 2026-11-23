import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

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
 * Security & Access Control Middleware
 * - Enforces server-verified token authorization for administrative pathways (prevents IDOR/BOLA & cookie forgery)
 * - Fails closed when ADMIN_SECRET_TOKEN is not configured
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect administrative routes and APIs
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const adminSecret = process.env.ADMIN_SECRET_TOKEN;
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;
    const sessionToken = request.cookies.get("session_token")?.value?.trim();
    const candidateToken = bearerToken || sessionToken || "";

    // Fail closed if ADMIN_SECRET_TOKEN is not set or token does not match
    const isAuthenticated =
      Boolean(adminSecret && adminSecret.length >= 32 && candidateToken) &&
      timingSafeEqualStr(candidateToken, adminSecret as string);

    if (!isAuthenticated) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          {
            success: false,
            error: "Forbidden",
            message: "Access denied. Valid administrative credentials are required.",
          },
          { status: 403 }
        );
      }

      // Redirect browser requests to unauthorized landing
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("error", "unauthorized");
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

