import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Process | Kief.",
  description: "From fibre to finished shirt, made in small runs in Sri Lanka.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
