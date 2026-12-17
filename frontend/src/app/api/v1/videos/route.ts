import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { normalizeYouTubeVideoId } from "@/lib/youtube";
import type { Video } from "@/types/content";

/**
 * GET /api/v1/videos
 * Public endpoint - Fetch published videos for frontend display
 */
export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const videosCollection = db.collection<Video>("videos");

    // Only fetch published videos, sorted by sortOrder
    const videos = await videosCollection
      .find({ status: "PUBLISHED" })
      .sort({ sortOrder: 1 })
      .toArray();

    // Remove MongoDB _id from response and normalize youtubeVideoId
    const cleanVideos = videos.map(({ _id, ...video }) => ({
      ...video,
      youtubeVideoId: normalizeYouTubeVideoId(video.youtubeVideoId),
    }));

    return NextResponse.json(cleanVideos, { status: 200 });
  } catch (error) {
    console.error("Error fetching videos:", error);
    // Return empty array on error so frontend doesn't break
    return NextResponse.json([], { status: 200 });
  }
}
