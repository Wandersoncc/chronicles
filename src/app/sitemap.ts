import type { MetadataRoute } from "next";
import { regions } from "@/content/regions";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...regions.map((r) => ({
      url: `${site.url}/realm/${r.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
