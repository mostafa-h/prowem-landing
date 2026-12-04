import { NextResponse } from "next/server";
import { isSameOrigin, SESSION_COOKIE, SESSION_COOKIE_OPTIONS } from "@/lib/auth";

// POST /api/auth/logout   removes the session cookie
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, error: "Request from another site" }, { status: 403 });
  }
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, "", { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
  return response;
}
