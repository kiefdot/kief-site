import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community | Kief.",
  description: "30% of Cycle One profits go to community work in Sri Lanka.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
