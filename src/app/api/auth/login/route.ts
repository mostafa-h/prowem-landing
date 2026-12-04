import { NextResponse } from "next/server";
import { checkLogin, createSession, isAuthConfigured, isSameOrigin, SESSION_COOKIE, SESSION_COOKIE_OPTIONS, SESSION_MAX_AGE } from "@/lib/auth";

// failed sign-ins per client: after 5 within 15 minutes, further attempts are refused until the
// 15 minutes are over (kept in memory: per server process, reset on restart)
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures: any = {};

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (forwarded ? forwarded.split(",")[0].trim() : request.headers.get("x-real-ip")) || "unknown";
}

// POST /api/auth/login   body: { username, password }
// 200 { success: true } and the session cookie; otherwise { success: false, error } with
// 400 (invalid input), 401 (wrong user name or password), 403 (other site), 429 (too many
// attempts) or 500 (sign-in not configured / unexpected error)
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, error: "Request from another site" }, { status: 403 });
  }
  if (!isAuthConfigured()) {
    console.log("[api] POST /api/auth/login: ADMIN_USERNAME, ADMIN_PASSWORD_HASH or SESSION_SECRET is not set");
    return NextResponse.json({ success: false, error: "Sign-in is not configured on the server" }, { status: 500 });
  }

  const ip = clientIp(request);
  const now = Date.now();
  if (failures[ip] && failures[ip].until <= now) {
    delete failures[ip];
  }
  if (failures[ip] && failures[ip].count >= MAX_FAILURES) {
    const wait = Math.ceil((failures[ip].until - now) / 1000);
    return NextResponse.json(
      { success: false, error: "Too many failed attempts, try again in " + Math.ceil(wait / 60) + " minutes" },
      { status: 429, headers: { "Retry-After": String(wait) } }
    );
  }

  let body: any;
  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json({ success: false, error: "Invalid JSON body" }, { status: 400 });
  }
  if (!body || typeof body.username != "string" || typeof body.password != "string" || !body.username || !body.password) {
    return NextResponse.json({ success: false, error: "Enter the user name and the password" }, { status: 400 });
  }

  try {
    if (!(await checkLogin(body.username, body.password))) {
      if (!failures[ip]) {
        failures[ip] = { count: 0, until: now + WINDOW_MS };
      }
      failures[ip].count++;
      return NextResponse.json({ success: false, error: "Wrong user name or password" }, { status: 401 });
    }
    delete failures[ip];
    const response = NextResponse.json({ success: true });
    response.cookies.set(SESSION_COOKIE, createSession(), { ...SESSION_COOKIE_OPTIONS, maxAge: SESSION_MAX_AGE });
    return response;
  } catch (e) {
    console.log("[api] POST /api/auth/login error", e);
    return NextResponse.json({ success: false, error: "Could not sign in" }, { status: 500 });
  }
}
