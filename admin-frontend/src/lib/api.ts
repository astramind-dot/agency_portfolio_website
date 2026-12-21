import type {
  AgencyLinks,
  ApiResponse,
  Customization,
  Project,
  Video,
} from "@/types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...options,
  });
  const json = await res.json();
  if (!res.ok)
    return { success: false, message: json.message ?? "Request failed" };
  return json;
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function login(email: string, password: string) {
  return request<never>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logout() {
  return request<never>("/api/auth/logout", { method: "POST" });
}

// ── Projects ──────────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  const res = await request<Project[]>("/api/projects");
  return res.data ?? [];
}

export async function createProject(
  data: Omit<Project, "id"> & { id: string },
) {
  return request<Project>("/api/projects", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateProject(id: string, data: Partial<Project>) {
  return request<Project>(`/api/projects/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteProject(id: string) {
  return request<never>(`/api/projects/${id}`, { method: "DELETE" });
}

// ── Videos ────────────────────────────────────────────────────────────────────

export async function getVideos(): Promise<Video[]> {
  const res = await request<Video[]>("/api/videos");
  return res.data ?? [];
}

export async function createVideo(data: Video) {
  return request<Video>("/api/videos", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateVideo(id: string, data: Partial<Video>) {
  return request<Video>(`/api/videos/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteVideo(id: string) {
  return request<never>(`/api/videos/${id}`, { method: "DELETE" });
}

// ── Agency Links ──────────────────────────────────────────────────────────────

export async function getAgencyLinks(): Promise<AgencyLinks> {
  const res = await request<AgencyLinks>("/api/agency-links");
  return (
    res.data ?? { whatsappUrl: "", facebookMessengerUrl: "", socialLinks: [] }
  );
}

export async function updateAgencyLinks(data: Partial<AgencyLinks>) {
  return request<AgencyLinks>("/api/agency-links", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// ── Customization ─────────────────────────────────────────────────────────────

export async function getCustomization(): Promise<Customization> {
  const res = await request<Customization>("/api/customization");
  return (
    res.data ?? {
      brandName: "",
      logoUrl: "",
      logoAlt: "",
      copyrightText: "",
      footerIntro: "",
      email: "",
      phone: "",
      location: "",
      socialLinks: [],
    }
  );
}

export async function updateCustomization(data: Partial<Customization>) {
  return request<Customization>("/api/customization", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// ── Uploads (Multer -> Cloudinary) ────────────────────────────────────────────

export type UploadImageResult = {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
};

export async function uploadImage(
  file: File,
  folder: "projects" | "branding" | "general" = "general",
): Promise<ApiResponse<UploadImageResult>> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const res = await fetch(`${BASE}/api/upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });
  const json = await res.json();
  if (!res.ok) {
    return { success: false, message: json.message ?? "Image upload failed" };
  }
  return json;
}
