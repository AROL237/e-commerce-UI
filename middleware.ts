import { NextRequest, NextResponse } from "next/server";
import { ExpressRequest } from "./expressRequest.type";
import { User } from "./types/MyType.type";

export async function middleware(request: ExpressRequest) {
  const url: string = request.nextUrl.pathname;

  if (url.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/auth", request.url));
  } else {
    try {
      const user: User | null = JSON.parse(
        localStorage.getItem("app-user") ?? ""
      );

      request.user = user;
      return NextResponse.next();
    } catch (error) {}
  }
}
export const config = {
  matcher: ["/admin/:path*"],
};
