import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/community",
  "Community: 30% of Cycle One profit goes back | Kief.",
  "30% of Cycle One profit goes to community work in Sri Lanka. Join the Kief list for releases and to see what it paid for."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
