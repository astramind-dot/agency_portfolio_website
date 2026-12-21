import { cacheLife, cacheTag } from "next/cache";
import { faqs, processSteps, projects, services, testimonials, videos } from "@/content/seed";
import { siteConfig } from "@/config/site";
import type {
  Faq,
  ProcessStep,
  Project,
  Service,
  SiteSettings,
  Testimonial,
  Video,
} from "@/types/content";

type CollectionName =
  "services" | "projects" | "videos" | "faqs" | "process-steps" | "testimonials";

const fallback = {
  services,
  projects,
  videos,
  faqs,
  "process-steps": processSteps,
  testimonials,
};

async function getCachedCollection<T>(name: CollectionName, apiBase: string): Promise<T[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`public-content:${name}`);

  // Try to fetch from internal API first (same server)
  try {
    const url = apiBase
      ? `${apiBase}/api/v1/${name}`
      : `http://localhost:${process.env.PORT || 3000}/api/v1/${name}`;

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store", // Always fetch fresh data
    });

    if (response.ok) {
      const payload: unknown = await response.json();
      const candidate = Array.isArray(payload)
        ? payload
        : payload && typeof payload === "object" && "data" in payload
          ? (payload as { data: unknown }).data
          : null;
      if (Array.isArray(candidate) && candidate.length > 0) return candidate as T[];
      if (candidate && typeof candidate === "object" && "items" in candidate) {
        const items = (candidate as { items: unknown }).items;
        if (Array.isArray(items) && items.length > 0) return items as T[];
      }
    }
  } catch (error) {
    // A local seed keeps public pages available while the API is offline or not yet deployed.
    console.log(`Using fallback data for ${name}`);
  }

  return fallback[name] as T[];
}

const apiBase =
  process.env.NODE_ENV === "development"
    ? ""
    : (process.env.CONTENT_API_URL?.replace(/\/$/, "") ??
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
      "");

export const getServices = () => getCachedCollection<Service>("services", apiBase);
export const getProjects = () => getCachedCollection<Project>("projects", apiBase);
export const getVideos = () => getCachedCollection<Video>("videos", apiBase);
export const getFaqs = () => getCachedCollection<Faq>("faqs", apiBase);
export const getProcessSteps = () => getCachedCollection<ProcessStep>("process-steps", apiBase);
export const getTestimonials = () => getCachedCollection<Testimonial>("testimonials", apiBase);

const defaultSiteSettings: SiteSettings = {
  brandName: siteConfig.name,
  logoAlt: `${siteConfig.name} logo`,
  footerIntro: "An independent digital studio bringing strategy, design and technology together.",
  email: siteConfig.email,
  phone: siteConfig.phone,
  location: siteConfig.location,
  copyrightText: `© ${siteConfig.name}. Made with intent.`,
  socialLinks: [...siteConfig.socialLinks],
};

async function getCachedSiteSettings(apiBaseUrl: string): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content:site-settings");

  try {
    const url = apiBaseUrl
      ? `${apiBaseUrl}/api/v1/site-settings`
      : `http://localhost:${process.env.PORT || 3000}/api/v1/site-settings`;

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store", // Always fetch fresh data
    });

    if (!response.ok) return defaultSiteSettings;

    const payload: unknown = await response.json();
    const outer =
      payload && typeof payload === "object" && "data" in payload
        ? (payload as { data: unknown }).data
        : payload;
    const candidate =
      outer && typeof outer === "object" && !Array.isArray(outer) && "settings" in outer
        ? (outer as { settings: unknown }).settings
        : outer;
    const record: Record<string, unknown> = Array.isArray(candidate)
      ? Object.fromEntries(
          candidate.flatMap((item) =>
            item && typeof item === "object" && "key" in item && "value" in item
              ? [[String((item as { key: unknown }).key), (item as { value: unknown }).value]]
              : [],
          ),
        )
      : candidate && typeof candidate === "object"
        ? (candidate as Record<string, unknown>)
        : {};
    const pickText = (key: string, fallbackValue: string) =>
      typeof record[key] === "string" ? (record[key] as string) : fallbackValue;
    const safeHttpsUrl = (value: unknown) => {
      if (typeof value !== "string") return undefined;
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" ? parsed.toString() : undefined;
      } catch {
        return undefined;
      }
    };
    const socialLinks = Array.isArray(record.socialLinks)
      ? record.socialLinks.flatMap((item) => {
          if (!item || typeof item !== "object" || !("label" in item) || !("href" in item))
            return [];
          const value = item as { label: unknown; href: unknown };
          const href = safeHttpsUrl(value.href);
          return typeof value.label === "string" && href ? [{ label: value.label, href }] : [];
        })
      : defaultSiteSettings.socialLinks;
    const logoUrl = safeHttpsUrl(record.logoUrl);
    return {
      brandName: pickText("brandName", defaultSiteSettings.brandName),
      logoUrl,
      logoAlt: pickText("logoAlt", defaultSiteSettings.logoAlt),
      footerIntro: pickText("footerIntro", defaultSiteSettings.footerIntro),
      email: pickText("email", defaultSiteSettings.email),
      phone: pickText("phone", defaultSiteSettings.phone),
      location: pickText("location", defaultSiteSettings.location),
      copyrightText: pickText("copyrightText", defaultSiteSettings.copyrightText),
      socialLinks,
    };
  } catch (error) {
    console.log("Using default site settings");
    return defaultSiteSettings;
  }
}

export const getSiteSettings = () => getCachedSiteSettings(apiBase);

export function getPublished<T extends { status?: string; sortOrder?: number }>(items: T[]) {
  return items
    .filter((item) => item.status === undefined || item.status === "PUBLISHED")
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}
