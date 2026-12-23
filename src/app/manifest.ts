import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.city}, ${site.state}`,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf9",
    theme_color: "#0d3866",
    icons: [{ src: "/photos/erie-baptist-logo-white.jpg", sizes: "1129x1200", type: "image/jpeg" }],
  };
}
