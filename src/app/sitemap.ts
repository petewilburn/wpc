import type { MetadataRoute } from "next"

const BASE_URL = "https://wilburnpacific.com"

const STATIC_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-11-04",
  "/company/contact": "2026-11-04",
}

function lastModForStatic(path: string): Date {
  return new Date(STATIC_LAST_MODIFIED[path] ?? "2026-11-04")
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: lastModForStatic("/"),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/company/contact`,
      lastModified: lastModForStatic("/company/contact"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]
}
