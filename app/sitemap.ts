import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/#projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/#services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/#about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/#toolkit`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/#contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
