import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Material Library", description: "What we work with, in plain words.", alternates: { canonical: "/materials" } };

const page: Editorial = {
  "eyebrow": "Our Kief",
  "title": "The material",
  "accent": "library.",
  "intro": "What we work with, in plain words.",
  "photo": {
    "src": "/images/processimg-1.jpg",
    "alt": "Weaver working at a wooden loom",
    "width": 2560,
    "height": 1707
  },
  "sections": [
    {
      "title": "Hemp",
      "text": "A plant fibre, strong and breathable, with a dry, textured hand that softens with wear."
    },
    {
      "title": "Linen",
      "text": "Made from flax. Cool against the skin and quick to dry. Our linen pieces are still to come."
    },
    {
      "title": "Handwoven cloth",
      "text": "Woven on a loom, so a thread runs thicker here and the weave shifts a little there."
    }
  ],
  "cta": {
    "label": "Care for your cloth",
    "href": "/care"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
