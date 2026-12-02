import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE_NAME = "rj_admin_session";

/**
 * Server-side route protection for all internal /admin/* sub-pages.
 * Public /admin remains the login entry page; any nested admin route requires
 * an active session cookie before rendering and redirects unauthenticated
 * requests to /admin.
 */
export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value?.trim();

  if (!sessionCookie) {
    const loginUrl = new URL("/admin", request.url);
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "no-store, private, max-age=0");
  return response;
}

export const config = {
  matcher: ["/admin/:path+"],
};
