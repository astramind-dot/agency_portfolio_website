import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import type { Project } from "@/types/content";

/**
 * GET /api/v1/projects
 * Public endpoint - Fetch published projects for frontend display
 */
export async function GET() {
  try {
    const db = await getDatabase();
    const projectsCollection = db.collection<Project>("projects");

    // Only fetch published projects, sorted by sortOrder
    const projects = await projectsCollection
      .find({ status: "PUBLISHED" })
      .sort({ sortOrder: 1 })
      .toArray();

    // Remove MongoDB _id from response
    const cleanProjects = projects.map(({ _id, ...project }) => {
      void _id;
      return project;
    });

    return NextResponse.json(cleanProjects, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { success: false, message: "Could not load published projects." },
      { status: 500 },
    );
  }
}
