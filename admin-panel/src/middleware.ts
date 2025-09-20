import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || req.headers.get("Authorization");

  const { pathname } = req.nextUrl;

  // Protect the root (/) page
  if (pathname === "/" && !token) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  return NextResponse.next();
}

export const config = {
 matcher: ["/:path*"], 
};
