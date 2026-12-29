import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/store",
  "Cycle One: limited hemp shirts from Sri Lanka | Kief.",
  "Himal, Terra and Fog. Three handmade hemp shirts, five pieces of each, never repeated. Join the list to hear when Cycle One opens."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
