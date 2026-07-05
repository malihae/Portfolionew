import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

const SITE_URL = "https://malihaehsan.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/research",
    "/experience",
    "/skills",
    "/education",
    "/certifications",
    "/blog",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
