import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://baanipreet.com", changeFrequency: "weekly", priority: 1 },
    { url: "https://baanipreet.com/explore", changeFrequency: "weekly", priority: 0.9 },
  ];
}
