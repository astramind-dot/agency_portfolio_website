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
 * GET /api/customization
 * Fetch current site customization settings (watermark/branding and YouTube)
 */
export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    const settings = await settingsCollection.findOne(settingsFilter("customization"));

    if (!settings) {
      // Return default structure if not found
      return jsonResponse(
        {
          success: true,
          data: {
            // Watermark/Branding settings
            brandName: "",
            logoUrl: "",
            logoAlt: "",
            copyrightText: "",
            footerIntro: "",

            // Contact information
            email: "",
            phone: "",
            location: "",

            // Social links (synced with agency-links)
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
          brandName: settings.brandName || "",
          logoUrl: settings.logoUrl || "",
          logoAlt: settings.logoAlt || "",
          copyrightText: settings.copyrightText || "",
          footerIntro: settings.footerIntro || "",
          email: settings.email || "",
          phone: settings.phone || "",
          location: settings.location || "",
          socialLinks: settings.socialLinks || [],
        },
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching customization settings:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PUT /api/customization
 * Update site customization settings (watermark/branding)
 */
export async function PUT(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();

    // Validate string fields
    const stringFields = [
      "brandName",
      "logoUrl",
      "logoAlt",
      "copyrightText",
      "footerIntro",
      "email",
      "phone",
      "location",
    ];

    for (const field of stringFields) {
      if (body[field] !== undefined && typeof body[field] !== "string") {
        return jsonResponse({ success: false, message: `${field} must be a string` }, 400, origin);
      }
    }

    // Validate socialLinks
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
    }

    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    const updateData = {
      brandName: body.brandName || "",
      logoUrl: body.logoUrl || "",
      logoAlt: body.logoAlt || "",
      copyrightText: body.copyrightText || "",
      footerIntro: body.footerIntro || "",
      email: body.email || "",
      phone: body.phone || "",
      location: body.location || "",
      socialLinks: body.socialLinks || [],
      updatedAt: new Date(),
    };

    // Update or insert customization settings
    await settingsCollection.updateOne(
      settingsFilter("customization"),
      { $set: updateData },
      { upsert: true },
    );
    revalidateTag("public-content:site-settings", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Customization settings updated successfully",
        data: updateData,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating customization settings:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PATCH /api/customization
 * Partially update customization settings
 */
export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const updates: Record<string, unknown> = {};

    // Build update object from provided fields only
    const allowedFields = [
      "brandName",
      "logoUrl",
      "logoAlt",
      "copyrightText",
      "footerIntro",
      "email",
      "phone",
      "location",
      "socialLinks",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        // Validate string fields
        if (field !== "socialLinks" && typeof body[field] !== "string") {
          return jsonResponse(
            { success: false, message: `${field} must be a string` },
            400,
            origin,
          );
        }

        // Validate socialLinks
        if (field === "socialLinks") {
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
        }

        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return jsonResponse({ success: false, message: "No valid fields to update" }, 400, origin);
    }

    updates.updatedAt = new Date();

    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    await settingsCollection.updateOne(
      settingsFilter("customization"),
      { $set: updates },
      { upsert: true },
    );
    revalidateTag("public-content:site-settings", { expire: 0 });

    // Fetch updated document
    const updated = await settingsCollection.findOne(settingsFilter("customization"));

    return jsonResponse(
      {
        success: true,
        message: "Customization settings updated successfully",
        data: {
          brandName: updated?.brandName || "",
          logoUrl: updated?.logoUrl || "",
          logoAlt: updated?.logoAlt || "",
          copyrightText: updated?.copyrightText || "",
          footerIntro: updated?.footerIntro || "",
          email: updated?.email || "",
          phone: updated?.phone || "",
          location: updated?.location || "",
          socialLinks: updated?.socialLinks || [],
        },
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating customization settings:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
