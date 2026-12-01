import type { MetadataRoute } from "next";
import siteData from "@/data/products.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://purrfect-home-finds.vercel.app";
  const now = new Date();

  const productUrls: MetadataRoute.Sitemap = siteData.products.map((p) => ({
    url: `${baseUrl}/products/${p.slug || p.asin}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...productUrls,
  ];
}
