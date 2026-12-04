import { NextResponse } from "next/server";
import { sessionFromRequest, verifySession } from "@/lib/auth";

// GET /api/auth/session   { success: true, authenticated: true | false }
// (the session cookie is HttpOnly, so the dashboard asks the server whether it is signed in)
export async function GET(request: Request) {
  return NextResponse.json(
    { success: true, authenticated: verifySession(sessionFromRequest(request)) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
