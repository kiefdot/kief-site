import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessories | Kief.",
  description: "Kief accessories are coming later.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
