import { NextRequest, NextResponse } from "next/server";
import { getCmsAdminConfig } from "@/lib/admin-config";

const PUBLIC_EXACT_OR_PREFIX_ROUTES = [
  "/services",
  "/projects",
  "/journal",
  "/about",
  "/contact",
];

const STATIC_PREFIXES = [
  "/_next/",
  "/api/",
  "/brand/",
  "/images/",
  "/videos/",
];

const STATIC_EXACT = new Set([
  "/",
  "/favicon.ico",
  "/robots.txt",
  "/sitemap.xml",
  "/file.svg",
  "/globe.svg",
  "/next.svg",
  "/vercel.svg",
  "/window.svg",
]);

function isFastPathPublic(pathname: string): boolean {
  if (STATIC_EXACT.has(pathname)) return true;
  if (STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
  for (const route of PUBLIC_EXACT_OR_PREFIX_ROUTES) {
    if (pathname === route || pathname.startsWith(`${route}/`)) {
      return true;
    }
  }
  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Strip any spoofable internal headers on every incoming request
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete("x-nirbhaya-admin-base");
  requestHeaders.delete("x-cms-internal");

  // 2. Unconditionally block direct external access to /cms-internal
  if (pathname === "/cms-internal" || pathname.startsWith("/cms-internal/")) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // 3. Zero-DB-latency fast path for known public routes, static assets, and
  //    file-extension probes (valid admin paths match /^\/[a-z0-9-/]+$/ and never contain '.')
  if (isFastPathPublic(pathname) || pathname.includes(".")) {
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // 4. Non-public candidate path: query cms_admin_config directly (no stale cache)
  const config = await getCmsAdminConfig();
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (
    normalizedPath === config.adminPath ||
    normalizedPath.startsWith(`${config.adminPath}/`)
  ) {
    const subpath = normalizedPath.slice(config.adminPath.length);
    const rewriteUrl = new URL(`/cms-internal${subpath}${search}`, request.url);
    requestHeaders.set("x-nirbhaya-admin-base", config.adminPath);
    requestHeaders.set("x-cms-internal", "1");
    return NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
  }

  // 5. All other non-matching paths (including /admin after path change) fall through -> 404
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
