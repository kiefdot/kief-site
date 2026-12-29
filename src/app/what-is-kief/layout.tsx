import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/what-is-kief",
  "Our story: handmade hemp clothing from Sri Lanka | Kief.",
  "Kief makes slow, minimal clothing from hemp and linen. Read why we choose handwoven cloth and handmade shirts over speed."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
