import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linen | Kief.",
  description: "Linen from Kief is coming later.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
