import { NextResponse } from "next/server";
import { openDb } from "@/lib/db";
import { isSameOrigin, sessionFromRequest, verifySession } from "@/lib/auth";
import { audit } from "@/lib/telemetry/audit";

// GET /api/content?locale=en   texts of that locale only: { data: { en: { key: value, ... } } }
// GET /api/content              texts of all locales: { data: { en: {...}, de: {...}, ar: {...} } }
export async function GET(request: Request) {
  const start = Date.now();
  const url = new URL(request.url);
  const locale = url.searchParams.get("locale");
  try {
    const db = openDb();
    let rows: any;
    if (locale) {
      rows = db.prepare("SELECT key, locale, value FROM translations WHERE locale = ?").all(locale);
    } else {
      rows = db.prepare("SELECT key, locale, value FROM translations").all();
    }
    db.close();

    const data: any = {};
    for (let i = 0; i < rows.length; i++) {
      if (!data[rows[i].locale]) {
        data[rows[i].locale] = {};
      }
      data[rows[i].locale][rows[i].key] = rows[i].value;
    }
    console.log("[api] GET /api/content locale=" + locale + " " + (Date.now() - start) + "ms");
    const response = NextResponse.json({ success: true, locale: locale, data: data });
    // remember the language of the visitor
    response.headers.set("Set-Cookie", "prowem_lang=" + locale + "; Path=/; SameSite=None");
    return response;
  } catch (e) {
    console.log("[api] GET /api/content error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}

const LOCALES = ["en", "de", "ar"];

// PUT /api/content   body: { key, locale, value }
// 200 { success: true } once the text is saved; otherwise { success: false, error } with
// 401 (not signed in), 403 (other site), 400 (invalid input), 404 (no such text) or 500 (unexpected error)
export async function PUT(request: Request) {
  // only for the signed-in admin, and only from this site (also checked in src/proxy.ts)
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, error: "Request from another site" }, { status: 403 });
  }
  if (!verifySession(sessionFromRequest(request))) {
    return NextResponse.json({ success: false, error: "Not signed in" }, { status: 401 });
  }
  let body: any;
  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json({ success: false, error: "Invalid JSON body" }, { status: 400 });
  }
  if (!body || typeof body.key != "string" || body.key == "") {
    return NextResponse.json({ success: false, error: "key must be a non-empty string" }, { status: 400 });
  }
  if (LOCALES.indexOf(body.locale) == -1) {
    return NextResponse.json({ success: false, error: "locale must be one of " + LOCALES.join(", ") }, { status: 400 });
  }
  if (typeof body.value != "string") {
    return NextResponse.json({ success: false, error: "value must be a string" }, { status: 400 });
  }

  try {
    const db = openDb();
    let result: any;
    try {
      // values are passed as parameters, so quotes, backslashes etc. in the text are stored as typed
      result = db.prepare("UPDATE translations SET value = ? WHERE key = ? AND locale = ?").run(body.value, body.key, body.locale);
    } finally {
      db.close();
    }
    if (result.changes == 0) {
      return NextResponse.json({ success: false, error: "No text " + body.key + " for locale " + body.locale }, { status: 404 });
    }
    audit("content.update", body.key + "@" + body.locale);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.log("[api] PUT /api/content error", e);
    return NextResponse.json({ success: false, error: "Could not save the text" }, { status: 500 });
  }
}
