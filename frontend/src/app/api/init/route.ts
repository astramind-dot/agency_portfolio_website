import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDatabase } from "@/lib/mongodb";

// One-time bootstrap endpoint to seed the initial admin account from ADMIN_EMAIL and ADMIN_PASSWORD env variables.
export async function POST(request: NextRequest) {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return NextResponse.json(
        { success: false, message: "Admin credentials not configured in environment variables" },
        { status: 500 },
      );
    }

    const db = await getDatabase();
    const adminsCollection = db.collection("admins");

    // Check if admin already exists
    const existingAdmin = await adminsCollection.findOne({ email: adminEmail.toLowerCase() });

    if (existingAdmin) {
      return NextResponse.json(
        { success: false, message: "Admin account already initialized" },
        { status: 400 },
      );
    }

    // Hash the password
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    // Create admin account
    await adminsCollection.insertOne({
      email: adminEmail.toLowerCase(),
      passwordHash,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { success: true, message: "Admin account initialized successfully" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Admin initialization error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
