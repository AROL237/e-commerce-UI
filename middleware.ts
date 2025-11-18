import { NextRequest, NextResponse } from "next/server";
import { ExpressRequest } from "./expressRequest.type";
import { User } from "./types/MyType.type";

export async function middleware(request: ExpressRequest) {
  const url: string = request.nextUrl.pathname;

  if (url.startsWith("/admin")) {
    return NextResponse.next();
    // return NextResponse.redirect(new URL("/auth", request.url));
  } else return NextResponse.next();
}
export const config = {
  matcher: ["/admin/:path*"],
};
