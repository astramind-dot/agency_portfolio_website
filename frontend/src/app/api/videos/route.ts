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
 * GET /api/videos
 * Fetch all videos
 */
export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    const videos = await videosCollection.find({}).sort({ sortOrder: 1 }).toArray();

    // Remove MongoDB _id from response and normalize youtubeVideoId
    const cleanVideos = videos.map(({ _id, ...video }) => {
      void _id;
      return {
        ...video,
        youtubeVideoId: normalizeYouTubeVideoId(video.youtubeVideoId),
      };
    });

    return jsonResponse(
      {
        success: true,
        data: cleanVideos,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching videos:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * POST /api/videos
 * Create a new video
 */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = ["id", "slug", "title", "category", "youtubeVideoId"];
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

    // Check if video ID already exists
    const existing = await videosCollection.findOne({ id: body.id });
    if (existing) {
      return jsonResponse(
        { success: false, message: "Video with this ID already exists" },
        409,
        origin,
      );
    }

    const newVideo: Video = {
      id: body.id,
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

    await videosCollection.insertOne(newVideo);
    revalidateTag("public-content:videos", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Video created successfully",
        data: newVideo,
      },
      201,
      origin,
    );
  } catch (error) {
    console.error("Error creating video:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
