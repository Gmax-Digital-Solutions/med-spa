import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";
import { treatments } from "@/content/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const pages = [
    ...site.nav.map((l) => l.href),
    ...treatments.filter((t) => t.page).map((t) => `/treatments/${t.slug}`),
    "/booking",
    "/privacy",
  ];
  return pages.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
