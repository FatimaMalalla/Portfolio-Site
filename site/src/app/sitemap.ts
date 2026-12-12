import type { MetadataRoute } from "next";
import { getAllItems } from "@/lib/content";
import { SECTIONS, SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getAllItems();
  const pages = ["", "/about", "/contact", ...SECTIONS.map((s) => `/${s.key}`)];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}` })),
    ...items.map((i) => ({ url: `${SITE.url}/${i.category}/${i.slug}` })),
  ];
}
