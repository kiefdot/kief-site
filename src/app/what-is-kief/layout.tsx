import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What is Kief | Kief.",
  description: "Small-batch hemp and linen clothing from Sri Lanka.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
