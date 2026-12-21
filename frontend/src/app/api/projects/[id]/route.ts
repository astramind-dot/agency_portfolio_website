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
 * GET /api/projects/[id]
 * Fetch a single project by ID
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const origin = request.headers.get("origin");
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  const { id } = await params;

  try {
    const db = await getDatabase();
    const projectsCollection = db.collection<Project>("projects");

    const project = await projectsCollection.findOne({ id });

    if (!project) {
      return jsonResponse({ success: false, message: "Project not found" }, 404, origin);
    }

    // Remove MongoDB _id from response
    const { _id, ...cleanProject } = project;
    void _id;

    return jsonResponse(
      {
        success: true,
        data: cleanProject,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error fetching project:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * PATCH /api/projects/[id]
 * Partially update project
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
      "title",
      "category",
      "summary",
      "coverStyle",
      "sortOrder",
      "status",
      "isConcept",
      "websiteUrl",
      "imageUrl",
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

    const db = await getDatabase();
    const projectsCollection = db.collection<Project>("projects");

    // Check if project exists
    const existing = await projectsCollection.findOne({ id });
    if (!existing) {
      return jsonResponse({ success: false, message: "Project not found" }, 404, origin);
    }

    await projectsCollection.updateOne({ id }, { $set: updates });
    revalidateTag("public-content:projects", { expire: 0 });

    // Fetch updated project
    const updated = await projectsCollection.findOne({ id });
    if (!updated) {
      return jsonResponse({ success: false, message: "Project not found" }, 404, origin);
    }
    const { _id, ...cleanProject } = updated;
    void _id;

    return jsonResponse(
      {
        success: true,
        message: "Project updated successfully",
        data: cleanProject,
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error updating project:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}

/**
 * DELETE /api/projects/[id]
 * Delete a project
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
    const projectsCollection = db.collection<Project>("projects");

    const result = await projectsCollection.deleteOne({ id });
    revalidateTag("public-content:projects", { expire: 0 });

    if (result.deletedCount === 0) {
      return jsonResponse({ success: false, message: "Project not found" }, 404, origin);
    }

    return jsonResponse(
      {
        success: true,
        message: "Project deleted successfully",
      },
      200,
      origin,
    );
  } catch (error) {
    console.error("Error deleting project:", error);
    return jsonResponse({ success: false, message: "Internal server error" }, 500, origin);
  }
}
