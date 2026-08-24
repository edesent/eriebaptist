import type { MetadataRoute } from "next";
import { siteUrl, isDemo } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (isDemo) {
    // Preview build: never let it compete with the church's own site.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
