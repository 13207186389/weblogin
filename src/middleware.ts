import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOGIN_ROUTE = "/login";

// Static file extensions to skip
const STATIC_EXTENSIONS = [
  ".ico",
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".gif",
  ".webp",
  ".webmanifest",
  ".css",
  ".js",
  ".map",
  ".woff",
  ".woff2",
  ".ttf",
];

function isPublicRoute(pathname: string): boolean {
  if (pathname === LOGIN_ROUTE) return true;

  // Skip Next.js internals and static files
  if (pathname.startsWith("/_next")) return true;
  if (pathname.startsWith("/favicon")) return true;

  // Skip static file extensions
  if (STATIC_EXTENSIONS.some((ext) => pathname.endsWith(ext))) return true;

  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  const loginUrl = new URL(LOGIN_ROUTE, request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // Match all routes except Next.js internals and static files
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
