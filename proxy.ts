import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { guestRegex, isDevelopmentEnvironment } from "./lib/constants";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  if (pathname.startsWith("/ping")) {
    return new Response("pong", { status: 200 });
  }

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const isPath = (path: string) =>
    pathname === path || pathname === `${base}${path}`;

  if (
    isPath("/welcome") ||
    isPath("/privacy") ||
    isPath("/terms")
  ) {
    return NextResponse.next();
  }

  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: !isDevelopmentEnvironment,
  });

  if (!token) {
    if (isPath("/login") || isPath("/register")) {
      return NextResponse.next();
    }

    const welcomeUrl = new URL(`${base}/welcome`, request.url);
    welcomeUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(welcomeUrl);
  }

  const isGuest = guestRegex.test(token.email ?? "");

  if (!isGuest && (isPath("/login") || isPath("/register"))) {
    return NextResponse.redirect(new URL(`${base}/`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/chat/:id",
    "/api/:path*",
    "/welcome",
    "/login",
    "/register",
    "/privacy",
    "/terms",
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};