import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/process",
  "How our handwoven hemp shirts are made | Kief.",
  "From hemp fibre to handwoven cloth to a finished shirt. How Kief makes clothing by hand, in small runs, in Sri Lanka."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
