// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("next-auth.session-token");
  // console.log("midlleware",token.value)
  // console.log("midlleware")
  if (!token) {
    // return NextResponse.redirect(new URL('/auth/signin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/rag/:path*", "/chat/:path*"],
};
