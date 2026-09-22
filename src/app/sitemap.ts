import type { MetadataRoute } from "next";
import { siteUrl, nav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["/", ...nav.map((n) => n.href), "/events", "/salvation"];
  return paths.map((p) => ({
    url: `${siteUrl}${p === "/" ? "" : p}`,
    lastModified: now,
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
