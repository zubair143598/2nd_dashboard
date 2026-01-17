import { NextResponse } from "next/server";
import { verifyToken } from "./lib/jwt";

export function proxy(req) {
  const pathname = req.nextUrl.pathname;

  // Admin protection
  if (pathname.startsWith("/admin")) {
    const token = req.cookies.get("admin_token")?.value;
    if (!token) return NextResponse.redirect(new URL("/login", req.url));
    try { verifyToken(token); } 
    catch { return NextResponse.redirect(new URL("/login", req.url)); }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
  };