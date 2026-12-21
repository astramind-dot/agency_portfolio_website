import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import type { Document, Filter } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { requireAdmin } from "@/lib/admin-session";

const settingsFilter = (id: string) => ({ _id: id }) as unknown as Filter<Document>;

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

/**
 * GET /api/agency-links
 * Fetch current agency social media links
 */
export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    const settings = await settingsCollection.findOne(settingsFilter("agency_links"));

    if (!settings) {
      // Return default empty structure if not found
      return jsonResponse(
        {
          success: true,
          data: {
            whatsappUrl: "",
            facebookMessengerUrl: "",
            socialLinks: [],
          },
        },
        200,
        origin,
      );
    }

    return jsonResponse(
      {
        success: true,
        data: {
          whatsappUrl: settings.whatsappUrl || "",
          facebookMessengerUrl: settings.facebookMessengerUrl || "",
          socialLinks: settings.socialLinks || [],
        },
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching agency links:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PUT /api/agency-links
 * Update agency social media links
 */
export async function PUT(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const { whatsappUrl, facebookMessengerUrl, socialLinks } = body;

    // Validate input
    if (typeof whatsappUrl !== "string" || typeof facebookMessengerUrl !== "string") {
      return jsonResponse({ success: false, message: "Invalid URL format" }, 400, origin);
    }

    if (!Array.isArray(socialLinks)) {
      return jsonResponse({ success: false, message: "socialLinks must be an array" }, 400, origin);
    }

    // Validate each social link
    for (const link of socialLinks) {
      if (!link || typeof link.label !== "string" || typeof link.href !== "string") {
        return jsonResponse(
          {
            success: false,
            message: "Each social link must have label and href strings",
          },
          400,
          origin,
        );
      }
    }

    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    // Update or insert agency links
    await settingsCollection.updateOne(
      settingsFilter("agency_links"),
      {
        $set: {
          whatsappUrl,
          facebookMessengerUrl,
          socialLinks,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    revalidateTag("public-content:site-settings", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Agency links updated successfully",
        data: {
          whatsappUrl,
          facebookMessengerUrl,
          socialLinks,
        },
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating agency links:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PATCH /api/agency-links
 * Partially update agency social media links
 */
export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const updates: Record<string, unknown> = {};

    // Build update object from provided fields only
    if (body.whatsappUrl !== undefined) {
      if (typeof body.whatsappUrl !== "string") {
        return jsonResponse(
          { success: false, message: "whatsappUrl must be a string" },
          400,
          origin,
        );
      }
      updates.whatsappUrl = body.whatsappUrl;
    }

    if (body.facebookMessengerUrl !== undefined) {
      if (typeof body.facebookMessengerUrl !== "string") {
        return jsonResponse(
          { success: false, message: "facebookMessengerUrl must be a string" },
          400,
          origin,
        );
      }
      updates.facebookMessengerUrl = body.facebookMessengerUrl;
    }

    if (body.socialLinks !== undefined) {
      if (!Array.isArray(body.socialLinks)) {
        return jsonResponse(
          { success: false, message: "socialLinks must be an array" },
          400,
          origin,
        );
      }

      for (const link of body.socialLinks) {
        if (!link || typeof link.label !== "string" || typeof link.href !== "string") {
          return jsonResponse(
            {
              success: false,
              message: "Each social link must have label and href strings",
            },
            400,
            origin,
          );
        }
      }

      updates.socialLinks = body.socialLinks;
    }

    if (Object.keys(updates).length === 0) {
      return jsonResponse({ success: false, message: "No valid fields to update" }, 400, origin);
    }

    updates.updatedAt = new Date();

    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    await settingsCollection.updateOne(
      settingsFilter("agency_links"),
      { $set: updates },
      { upsert: true },
    );
    revalidateTag("public-content:site-settings", { expire: 0 });

    // Fetch updated document
    const updated = await settingsCollection.findOne(settingsFilter("agency_links"));

    return jsonResponse(
      {
        success: true,
        message: "Agency links updated successfully",
        data: {
          whatsappUrl: updated?.whatsappUrl || "",
          facebookMessengerUrl: updated?.facebookMessengerUrl || "",
          socialLinks: updated?.socialLinks || [],
        },
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating agency links:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
