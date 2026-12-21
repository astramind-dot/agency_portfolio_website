import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { getDatabase } from "@/lib/mongodb";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { setAdminSessionCookie } from "@/lib/admin-session";

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate required fields
    if (!email || typeof email !== "string") {
      return jsonResponse({ success: false, message: "Email is required" }, 400, origin);
    }

    if (!password || typeof password !== "string") {
      return jsonResponse({ success: false, message: "Password is required" }, 400, origin);
    }

    // Get database connection
    const db = await getDatabase();
    const adminsCollection = db.collection("admins");

    // Find admin by email
    const admin = await adminsCollection.findOne({ email: email.toLowerCase().trim() });

    if (!admin) {
      return jsonResponse({ success: false, message: "Invalid email or password" }, 401, origin);
    }

    // Compare password with stored hash
    const isValidPassword = await bcrypt.compare(password, admin.passwordHash);

    if (!isValidPassword) {
      return jsonResponse({ success: false, message: "Invalid email or password" }, 401, origin);
    }

    // Login successful
    const response = jsonResponse(
      {
        success: true,
        message: "Login successful",
      },
      200,
      origin,
    );
    setAdminSessionCookie(response, admin.email);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
