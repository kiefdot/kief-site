import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Collections", description: "Each collection is a cycle: a few designs, made in small numbers, then closed.", alternates: { canonical: "/collections" } };

const page: Editorial = {
  "eyebrow": "Collections",
  "title": "Cycle by",
  "accent": "cycle.",
  "intro": "Each collection is a cycle: a few designs, made in small numbers, then closed.",
  "sections": [
    {
      "title": "Cycle One",
      "text": "Himal, Terra and Fog. Five of each."
    },
    {
      "title": "Cycle Two",
      "text": "Coming soon."
    }
  ],
  "cta": {
    "label": "See Cycle One",
    "href": "/store"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
