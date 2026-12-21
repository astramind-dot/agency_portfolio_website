import { NextResponse } from "next/server";

/**
 * Add CORS headers for dashboard requests
 */
export function corsHeaders(origin?: string | null) {
  const allowedOrigin = process.env.DASHBOARD_ORIGIN || "http://localhost:3001";
  
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };

  // Grant credentialed CORS strictly to the configured admin dashboard origin; omit Access-Control-Allow-Origin otherwise.
  if (origin === allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
    headers["Access-Control-Allow-Credentials"] = "true";
  }

  return headers;
}

/**
 * Handle preflight OPTIONS requests
 */
export function handleOptions(request: Request) {
  const origin = request.headers.get("origin");
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(origin),
  });
}

/**
 * Create a JSON response with CORS headers
 */
export function jsonResponse(
  data: unknown,
  status: number = 200,
  origin?: string | null
) {
  return NextResponse.json(data, {
    status,
    headers: corsHeaders(origin),
  });
}
