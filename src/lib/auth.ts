// Admin sign-in for the dashboard: one admin account, configured with environment variables
// (see .env.example), and a signed session cookie. Server only (route handlers and src/proxy.ts,
// which runs on Node.js).
//
//   ADMIN_USERNAME       the admin's user name
//   ADMIN_PASSWORD_HASH  scrypt:<salt hex>:<hash hex> of the password (never the password itself)
//   SESSION_SECRET       random string of at least 32 characters, signs the session cookie
//
// Session cookie: <user name, base64url>.<expiry, ms>.<HMAC-SHA256 of the first two parts>

import crypto from "crypto";

export const SESSION_COOKIE = "prowem_admin";
// a session lasts 8 hours, then the admin signs in again
export const SESSION_MAX_AGE = 8 * 60 * 60;

function secret() {
  return process.env.SESSION_SECRET || "";
}

// true when the three environment variables are set (no sign-in is possible otherwise)
export function isAuthConfigured() {
  return !!(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD_HASH && secret().length >= 32);
}

// compares two strings in constant time (hashed first, so the lengths are equal too)
function sameText(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function scrypt(password: string, salt: Buffer, length: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, length, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

// hash for ADMIN_PASSWORD_HASH (used to create the admin password, see .env.example)
export async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return "scrypt:" + salt.toString("hex") + ":" + hash.toString("hex");
}

// true when the user name and password are the admin's
export async function checkLogin(username: string, password: string) {
  if (!isAuthConfigured()) return false;
  const parts = (process.env.ADMIN_PASSWORD_HASH || "").split(":");
  if (parts.length != 3 || parts[0] != "scrypt") return false;
  const expected = Buffer.from(parts[2], "hex");
  const actual = await scrypt(password, Buffer.from(parts[1], "hex"), expected.length);
  // both checks always run, so the answer takes as long for a wrong user name as for a wrong password
  const userOk = sameText(username, process.env.ADMIN_USERNAME || "");
  const passwordOk = actual.length == expected.length && crypto.timingSafeEqual(actual, expected);
  return userOk && passwordOk;
}

function sign(data: string) {
  return crypto.createHmac("sha256", secret()).update(data).digest("base64url");
}

// value of the session cookie for the admin, valid for SESSION_MAX_AGE
export function createSession() {
  const user = Buffer.from(process.env.ADMIN_USERNAME || "").toString("base64url");
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = user + "." + expires;
  return payload + "." + sign(payload);
}

// true when the cookie value is a session this server signed, not expired, for the current admin
export function verifySession(token: string | undefined | null) {
  if (!token || !isAuthConfigured()) return false;
  const parts = token.split(".");
  if (parts.length != 3) return false;
  const payload = parts[0] + "." + parts[1];
  if (!sameText(parts[2], sign(payload))) return false;
  if (!(Number(parts[1]) > Date.now())) return false;
  return Buffer.from(parts[0], "base64url").toString() === process.env.ADMIN_USERNAME;
}

// the session cookie of a request (route handlers get a plain Request)
export function sessionFromRequest(request: Request) {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i != -1 && part.slice(0, i).trim() == SESSION_COOKIE) {
      return part.slice(i + 1).trim();
    }
  }
  return null;
}

// against cross-site requests: a browser sends Origin with PUT / POST, and it must be this site.
// Requests without Origin (curl, server to server) carry no visitor cookies, so they still need a
// valid session of their own.
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch (e) {
    return false;
  }
}

// options of the session cookie: not readable by scripts, HTTPS only, never sent with requests
// from other sites
export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "strict" as const,
  path: "/",
};
