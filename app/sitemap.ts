import type { MetadataRoute } from "next";
import { projects, site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...projects.filter(({ hasOriginal }) => hasOriginal).map(({ slug }) => `/${slug}/original`),
    "/reflection", "/about",
    ...projects.flatMap(({ slug }) => [`/${slug}`, `/${slug}/process`]),
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
