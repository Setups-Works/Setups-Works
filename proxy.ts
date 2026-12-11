import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, verifyToken } from "@/lib/admin/session";

// A quick check that sends visitors without a session to the login page.
// Every admin page and action checks the session again, so this is only the first gate.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/sw-admin/login") return NextResponse.next();
  if (await verifyToken(request.cookies.get(COOKIE)?.value)) return NextResponse.next();
  const login = new URL("/sw-admin/login", request.url);
  if (pathname !== "/sw-admin") login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

export const config = { matcher: ["/sw-admin/:path*", "/sw-preview/:path*"] };
