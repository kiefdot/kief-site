import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/hemp",
  "Hemp fabric: why we start with hemp | Kief.",
  "Hemp is one of the oldest natural fibres: breathable, durable and minimally processed. See why every Kief shirt begins with it."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
