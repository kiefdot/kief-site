import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hemp | Kief.",
  description: "Why Kief starts with hemp: breathable, durable and minimally processed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
