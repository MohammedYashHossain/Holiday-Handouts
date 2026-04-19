import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";

const routes = [
  "/",
  "/about",
  "/team",
  "/impact",
  "/gallery",
  "/get-involved",
  "/donate",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
