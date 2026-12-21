import type { MetadataRoute } from "next";
import { META, SITE_URL } from "../seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(META) as (keyof typeof META)[]).map((p) => ({
    url: `${SITE_URL}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
