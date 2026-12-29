import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/linen",
  "Linen, coming soon | Kief.",
  "Linen clothing from Kief, made in small runs in Sri Lanka. Coming soon."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
