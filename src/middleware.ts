import { updateSession } from "@/utils/supabase/middleware";
import { type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const res = await updateSession(request);
  const pathname = request.nextUrl.pathname;

  // Skip auth check for public routes and auth-related endpoints
  if (
    pathname.startsWith("/auth") ||
    pathname.startsWith("/signin") ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/waitlist") || // Add other public API endpoints here
    pathname.startsWith("/join")
  ) {
    return res;
  }

  // Let updateSession handle the auth check and redirection
  return res;
}

export const config = {
  matcher: [
    "/app/:path*",
    "/auth/:path*",
    "/signin",
    "/api/:path*", // Add protection for API routes
  ],
};
