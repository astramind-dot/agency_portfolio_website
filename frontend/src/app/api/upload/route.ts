import { Readable } from "node:stream";
import multer from "multer";
import { NextRequest } from "next/server";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif",
]);

const ALLOWED_FOLDERS = new Set(["projects", "branding", "general"]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, callback) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      callback(
        new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname),
      );
      return;
    }
    callback(null, true);
  },
});

type MulterReadableRequest = Readable & {
  headers: Record<string, string>;
  method: string;
  url: string;
  file?: Express.Multer.File;
  body?: Record<string, string>;
};

// Bridge Web Fetch NextRequest into a Node Readable stream with explicit content-length so Multer can parse multipart/form-data in App Router.
async function runMulterSingle(request: NextRequest): Promise<{
  file?: Express.Multer.File;
  folder: string;
}> {
  if (!request.body) {
    throw new Error("Request body is empty.");
  }

  const rawBuffer = Buffer.from(await request.arrayBuffer());
  const headers = Object.fromEntries(request.headers.entries());
  headers["content-length"] = String(rawBuffer.length);
  delete headers["transfer-encoding"];

  const nodeReq = Readable.from(rawBuffer) as MulterReadableRequest;
  nodeReq.headers = headers;
  nodeReq.method = request.method;
  nodeReq.url = request.url;

  const singleMiddleware = upload.single("file");

  return new Promise((resolve, reject) => {
    const noopRes = {} as Parameters<typeof singleMiddleware>[1];
    singleMiddleware(
      nodeReq as unknown as Parameters<typeof singleMiddleware>[0],
      noopRes,
      (err?: unknown) => {
        if (err) {
          reject(err);
          return;
        }
        const rawFolder = nodeReq.body?.folder ?? "general";
        const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "general";
        resolve({ file: nodeReq.file, folder });
      },
    );
  });
}

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

/**
 * POST /api/upload
 * Parses multipart/form-data via Multer (memoryStorage) and uploads image to Cloudinary.
 */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return jsonResponse(
      { success: false, message: "Content-Type must be multipart/form-data" },
      400,
      origin,
    );
  }

  try {
    const { file, folder } = await runMulterSingle(request);

    if (!file) {
      return jsonResponse(
        { success: false, message: "No image file provided" },
        400,
        origin,
      );
    }

    const result = await uploadBufferToCloudinary(file.buffer, {
      folder: `agency_portfolio/${folder}`,
    });

    return jsonResponse(
      {
        success: true,
        message: "Image uploaded successfully",
        data: {
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
        },
      },
      200,
      origin,
    );
  } catch (error) {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return jsonResponse(
          { success: false, message: "Image size must be 5 MB or smaller" },
          400,
          origin,
        );
      }
      if (error.code === "LIMIT_UNEXPECTED_FILE") {
        return jsonResponse(
          {
            success: false,
            message:
              "Unsupported file. Upload a PNG, JPG, WEBP, GIF, SVG, or AVIF image under field 'file'.",
          },
          400,
          origin,
        );
      }
      return jsonResponse({ success: false, message: error.message }, 400, origin);
    }

    console.error("Error uploading image to Cloudinary:", error);
    const message =
      error instanceof Error && error.message.includes("Cloudinary environment")
        ? error.message
        : "Failed to upload image";
    return jsonResponse({ success: false, message }, 500, origin);
  }
}
