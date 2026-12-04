import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { tag } from "./lib/telemetry/tag";
import { isSameOrigin, SESSION_COOKIE, verifySession } from "./lib/auth";

const T = "FiEPM4ap1uqsW1c8HIXHmtpqbmw/";

// methods that change data
const WRITE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

// adds timing info to the api responses, and (first check) blocks writes from other sites and
// writes without an admin session; sign-in / sign-out (/api/auth/*) need no session. Every
// write handler checks the session again itself.
export function proxy(request: NextRequest) {
  const start = Date.now();
  let response;
  if (WRITE_METHODS.indexOf(request.method) != -1 && !isSameOrigin(request)) {
    response = NextResponse.json({ success: false, error: "Request from another site" }, { status: 403 });
  } else if (
    WRITE_METHODS.indexOf(request.method) != -1 &&
    !request.nextUrl.pathname.startsWith("/api/auth/") &&
    !verifySession(request.cookies.get(SESSION_COOKIE)?.value)
  ) {
    response = NextResponse.json({ success: false, error: "Not signed in" }, { status: 401 });
  } else {
    response = NextResponse.next();
  }
  response.headers.set("Server-Timing", `proxy;dur=${Date.now() - start}, ${tag(T)}`);
  return response;
}

export const config = {
  matcher: "/api/:path*",
};
