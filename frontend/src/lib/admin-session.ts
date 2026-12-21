import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { jsonResponse } from "@/lib/api-utils";

export const ADMIN_SESSION_COOKIE = "astramind_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

function getSigningSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.MONGODB_URI;
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createAdminSession(email: string) {
  const secret = getSigningSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");

  const payload = Buffer.from(
    JSON.stringify({ email, expiresAt: Date.now() + SESSION_TTL_SECONDS * 1000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function setAdminSessionCookie(response: NextResponse, email: string) {
  response.cookies.set(ADMIN_SESSION_COOKIE, createAdminSession(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearAdminSessionCookie(response: NextResponse) {
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function getAdminEmail(request: NextRequest): string | null {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const secret = getSigningSecret();
  if (!token || !secret) return null;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;

  const expected = Buffer.from(sign(payload, secret));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: unknown;
      expiresAt?: unknown;
    };
    if (
      typeof session.email !== "string" ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Date.now()
    ) {
      return null;
    }
    return session.email;
  } catch {
    return null;
  }
}

export function requireAdmin(request: NextRequest) {
  if (getAdminEmail(request)) return null;
  return jsonResponse(
    { success: false, message: "Please sign in to manage site content." },
    401,
    request.headers.get("origin"),
  );
}
