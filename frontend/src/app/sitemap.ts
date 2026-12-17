import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getProjects, getPublished, getServices } from "@/lib/content";

const staticRoutes = [
  "",
  "/services",
  "/portfolio",
  "/about",
  "/contact",
  "/videos",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await getServices();
  const routes = [
    ...staticRoutes.map((path) => ({ path, priority: path === "" ? 1 : 0.7 })),
    ...getPublished(services).map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.6,
    })),
    // Projects no longer have detail pages - they link to external websites
  ];
  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority,
  }));
}
