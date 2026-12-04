import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/gallery", "/about", "/contact"];
  return pages.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
