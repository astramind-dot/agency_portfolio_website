import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export type PublicCollection = "services" | "faqs" | "process-steps" | "testimonials";

export async function getPublicCollection(collection: PublicCollection) {
  try {
    const db = await getDatabase();
    const entries = await db
      .collection(collection)
      .find({
        $or: [{ status: "PUBLISHED" }, { status: { $exists: false } }],
      })
      .sort({ sortOrder: 1 })
      .limit(200)
      .toArray();

    return NextResponse.json(
      entries.map(({ _id, ...entry }) => {
        void _id;
        return entry;
      }),
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
      },
    );
  } catch (error) {
    console.error(`Error fetching public ${collection}:`, error);
    return NextResponse.json(
      { success: false, message: "Could not load site content." },
      { status: 500 },
    );
  }
}
