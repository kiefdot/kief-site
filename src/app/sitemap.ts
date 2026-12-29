import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "store", "what-is-kief", "hemp", "process", "community", "linen", "accessories", "journal", "our-promise", "our-makers", "care", "earth", "materials", "shipping", "women", "collections", "home-living"];
  const posts = (await getPosts()).filter((p) => p.published).map((p) => `journal/${p.slug}`);
  return [...pages, ...posts].map((p) => ({ url: `https://kiefdot.com/${p}` }));
}
