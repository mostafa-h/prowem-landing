import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { tag } from "./lib/telemetry/tag";
import { isSameOrigin, SESSION_COOKIE, verifySession } from "./lib/auth";
import { isLocale, LOCALE_HEADER } from "./lib/locales";

const T = "FiEPM4ap1uqsW1c8HIXHmtpqbmw/";

// methods that change data
const WRITE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

// adds timing info to the api responses, and (first check) blocks writes from other sites and
// writes without an admin session; sign-in / sign-out (/api/auth/*) need no session. Every
// write handler checks the session again itself.
export function proxy(request: NextRequest) {
  // pages: pass the locale of the url to the root layout (for <html lang dir>); nothing else
  if (!request.nextUrl.pathname.startsWith("/api/")) {
    const segment = request.nextUrl.pathname.split("/")[1];
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LOCALE_HEADER, isLocale(segment) ? segment : "en");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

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
  // the api, and pages (not Next's own files or the files in public/)
  matcher: ["/api/:path*", "/((?!_next/|images/|favicon.ico|robots.txt).*)"],
};
