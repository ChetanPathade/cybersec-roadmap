import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import subdomains from "../../data/subdomains.json";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "",
  "domains",
  "certifications",
  "tools",
  "labs",
  "careers",
  "cheatsheets",
  "channels",
  "challenges",
  "interview",
  "quiz",
  "about",
];

/** Every public page, generated from the data so new tracks are included automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string) => `${SITE_URL}/${path ? `${path}/` : ""}`;

  return [
    ...STATIC_PATHS.map((path) => ({
      url: page(path),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...subdomains.map((domain) => ({
      url: page(`domains/${domain.slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
