import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { getDatabase } from "@/lib/mongodb";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { extractYouTubeVideoId, normalizeYouTubeVideoId } from "@/lib/youtube";
import { requireAdmin } from "@/lib/admin-session";
import type { Video } from "@/types/content";

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

/**
 * GET /api/videos/[id]
 * Fetch a single video by ID
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  const { id } = await params;

  try {
    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    const video = await videosCollection.findOne({ id });

    if (!video) {
      return jsonResponse({ success: false, message: "Video not found" }, 404, origin);
    }

    // Remove MongoDB _id from response and normalize youtubeVideoId
    const { _id, ...cleanVideo } = video;
    void _id;
    cleanVideo.youtubeVideoId = normalizeYouTubeVideoId(cleanVideo.youtubeVideoId || "");

    return jsonResponse(
      {
        success: true,
        data: cleanVideo,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching video:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PUT /api/videos/[id]
 * Replace entire video
 */
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  const { id } = await params;

  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = ["slug", "title", "category", "youtubeVideoId"];
    for (const field of requiredFields) {
      if (!body[field] || typeof body[field] !== "string") {
        return jsonResponse(
          { success: false, message: `${field} is required and must be a string` },
          400,
          origin,
        );
      }
    }

    const extractedVideoId = extractYouTubeVideoId(body.youtubeVideoId);
    if (!extractedVideoId) {
      return jsonResponse(
        { success: false, message: "Invalid YouTube URL or video ID" },
        400,
        origin,
      );
    }

    // Validate status
    const validStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];
    if (body.status && !validStatuses.includes(body.status)) {
      return jsonResponse({ success: false, message: "Invalid status value" }, 400, origin);
    }

    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    // Check if video exists
    const existing = await videosCollection.findOne({ id });
    if (!existing) {
      return jsonResponse({ success: false, message: "Video not found" }, 404, origin);
    }

    const updatedVideo: Video = {
      id: id, // Keep original ID
      slug: body.slug,
      title: body.title,
      description: typeof body.description === "string" ? body.description : "",
      category: body.category,
      youtubeVideoId: extractedVideoId,
      publishedAt: body.publishedAt || undefined,
      duration: body.duration || undefined,
      sortOrder: body.sortOrder || 0,
      status: body.status || "DRAFT",
      isSample: body.isSample || false,
    };

    await videosCollection.updateOne({ id }, { $set: updatedVideo });
    revalidateTag("public-content:videos", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Video updated successfully",
        data: updatedVideo,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating video:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PATCH /api/videos/[id]
 * Partially update video
 */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  const { id } = await params;

  try {
    const body = await request.json();
    const updates: Record<string, unknown> = {};

    // Build update object from provided fields
    const allowedFields = [
      "slug",
      "title",
      "description",
      "category",
      "youtubeVideoId",
      "publishedAt",
      "duration",
      "sortOrder",
      "status",
      "isSample",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return jsonResponse({ success: false, message: "No valid fields to update" }, 400, origin);
    }

    // Validate status if provided
    const validStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];
    if (updates.status && !validStatuses.includes(updates.status as string)) {
      return jsonResponse({ success: false, message: "Invalid status value" }, 400, origin);
    }

    if (updates.youtubeVideoId !== undefined) {
      if (typeof updates.youtubeVideoId !== "string") {
        return jsonResponse(
          { success: false, message: "youtubeVideoId must be a string" },
          400,
          origin,
        );
      }
      const extractedVideoId = extractYouTubeVideoId(updates.youtubeVideoId);
      if (!extractedVideoId) {
        return jsonResponse(
          { success: false, message: "Invalid YouTube URL or video ID" },
          400,
          origin,
        );
      }
      updates.youtubeVideoId = extractedVideoId;
    }

    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    // Check if video exists
    const existing = await videosCollection.findOne({ id });
    if (!existing) {
      return jsonResponse({ success: false, message: "Video not found" }, 404, origin);
    }

    await videosCollection.updateOne({ id }, { $set: updates });
    revalidateTag("public-content:videos", { expire: 0 });

    // Fetch updated video
    const updated = await videosCollection.findOne({ id });
    if (!updated) {
      return jsonResponse({ success: false, message: "Video not found" }, 404, origin);
    }
    const { _id, ...cleanVideo } = updated;
    void _id;
    cleanVideo.youtubeVideoId = normalizeYouTubeVideoId(cleanVideo.youtubeVideoId || "");

    return jsonResponse(
      {
        success: true,
        message: "Video updated successfully",
        data: cleanVideo,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating video:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * DELETE /api/videos/[id]
 * Delete a video
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  const { id } = await params;

  try {
    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    const result = await videosCollection.deleteOne({ id });

    if (result.deletedCount === 0) {
      return jsonResponse({ success: false, message: "Video not found" }, 404, origin);
    }

    revalidateTag("public-content:videos", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Video deleted successfully",
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error deleting video:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
