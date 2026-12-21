import { NextRequest } from "next/server";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { clearAdminSessionCookie } from "@/lib/admin-session";

export function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

export async function POST(request: NextRequest) {
  const response = jsonResponse(
    { success: true, message: "Signed out." },
    200,
    request.headers.get("origin"),
  );
  clearAdminSessionCookie(response);
  return response;
}
