import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { openDb } from "@/lib/db";
import { isSameOrigin, sessionFromRequest, verifySession } from "@/lib/auth";
import { audit } from "@/lib/telemetry/audit";

// GET /api/events?locale=en&status=all
export async function GET(request: Request) {
  const start = Date.now();
  const url = new URL(request.url);
  const locale = url.searchParams.get("locale") || "en";
  const status = url.searchParams.get("status") || "all";
  try {
    const db = openDb();
    let rows: any;
    if (status != "all") {
      rows = db.prepare("SELECT * FROM events WHERE status = ?").all(status);
    } else {
      rows = db.prepare("SELECT * FROM events").all();
    }
    db.close();

    const data = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      row.title = row["title_" + locale];
      row.description = row["desc_" + locale];
      data.push(row);
    }
    console.log("[api] GET /api/events locale=" + locale + " status=" + status + " " + (Date.now() - start) + "ms");
    return NextResponse.json({ success: true, data: data });
  } catch (e) {
    console.log("[api] GET /api/events error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}

const LOCALES = ["en", "de", "ar"];
const STATUSES = ["upcoming", "live", "completed"];

// PUT /api/events   body: { id, locale, title, status }
// 200 { success: true } once the event is saved; otherwise { success: false, error } with
// 401 (not signed in), 403 (other site), 400 (invalid input), 404 (no such event) or 500 (unexpected error)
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
  if (!body || !Number.isInteger(body.id)) {
    return NextResponse.json({ success: false, error: "id must be an integer" }, { status: 400 });
  }
  // the locale picks the title column (title_en / title_de / title_ar); a column name cannot be a
  // parameter, so only these values are allowed
  if (LOCALES.indexOf(body.locale) == -1) {
    return NextResponse.json({ success: false, error: "locale must be one of " + LOCALES.join(", ") }, { status: 400 });
  }
  if (typeof body.title != "string") {
    return NextResponse.json({ success: false, error: "title must be a string" }, { status: 400 });
  }
  if (STATUSES.indexOf(body.status) == -1) {
    return NextResponse.json({ success: false, error: "status must be one of " + STATUSES.join(", ") }, { status: 400 });
  }

  try {
    const db = openDb();
    let result: any;
    try {
      // values are passed as parameters, so quotes, backslashes etc. in the title are stored as typed
      result = db
        .prepare("UPDATE events SET status = ?, title_" + body.locale + " = ? WHERE id = ?")
        .run(body.status, body.title, body.id);
    } finally {
      db.close();
    }
    if (result.changes == 0) {
      return NextResponse.json({ success: false, error: "No event with id " + body.id }, { status: 404 });
    }
    // the update went through: drop the cached event lists (all locales and status filters) so the
    // next landing page request loads the new data. expire: 0 = no stale copy is served meanwhile
    // ("max" would serve the old list once more while refreshing)
    revalidateTag("events", { expire: 0 });
    audit("event.update", "#" + body.id);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.log("[api] PUT /api/events error", e);
    return NextResponse.json({ success: false, error: "Could not save the event" }, { status: 500 });
  }
}
