import type { MetadataRoute } from "next"
import { SITE, SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE.pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }))
}
