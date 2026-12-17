import type { MetadataRoute } from "next";
import { profile, seo } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${seo.siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${seo.siteUrl}${profile.resumeUrl}`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
