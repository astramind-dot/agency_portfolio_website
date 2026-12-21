import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { getDatabase } from "@/lib/mongodb";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { requireAdmin } from "@/lib/admin-session";
import type { Project } from "@/types/content";

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

/**
 * GET /api/projects
 * Fetch all projects
 */
export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const db = await getDatabase();
    const projectsCollection = db.collection<Project>("projects");

    const projects = await projectsCollection.find({}).sort({ sortOrder: 1 }).toArray();

    // Remove MongoDB _id from response
    const cleanProjects = projects.map(({ _id, ...project }) => {
      void _id;
      return project;
    });

    return jsonResponse(
      {
        success: true,
        data: cleanProjects,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching projects:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * POST /api/projects
 * Create a new project
 */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = ["id", "title", "category", "summary"];
    for (const field of requiredFields) {
      if (!body[field] || typeof body[field] !== "string") {
        return jsonResponse(
          { success: false, message: `${field} is required and must be a string` },
          400,
          origin,
        );
      }
    }

    // Validate status
    const validStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];
    if (body.status && !validStatuses.includes(body.status)) {
      return jsonResponse({ success: false, message: "Invalid status value" }, 400, origin);
    }

    const db = await getDatabase();
    const projectsCollection = db.collection<Project>("projects");

    // Check if project ID already exists
    const existing = await projectsCollection.findOne({ id: body.id });
    if (existing) {
      return jsonResponse(
        { success: false, message: "Project with this ID already exists" },
        409,
        origin,
      );
    }

    const newProject: Project = {
      id: body.id,
      title: body.title,
      category: body.category,
      summary: body.summary,
      coverStyle: body.coverStyle || "",
      sortOrder: body.sortOrder || 0,
      status: body.status || "DRAFT",
      isConcept: body.isConcept || false,
      websiteUrl: body.websiteUrl || undefined,
      imageUrl: body.imageUrl || undefined,
    };

    await projectsCollection.insertOne(newProject);
    revalidateTag("public-content:projects", { expire: 0 });

    return jsonResponse(
      {
        success: true,
        message: "Project created successfully",
        data: newProject,
      },
      201,
      origin,
    );
  } catch (error) {
    console.error("Error creating project:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
