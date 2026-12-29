import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/accessories",
  "Accessories, coming soon | Kief.",
  "Accessories in natural materials from Kief, Sri Lanka. Coming soon."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
