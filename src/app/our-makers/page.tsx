import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Our Makers", description: "Someone wove this. Someone cut it, sewed it and checked the last button. We would like you to know them.", alternates: { canonical: "/our-makers" } };

const page: Editorial = {
  "eyebrow": "Our Kief",
  "title": "The people",
  "accent": "in every shirt.",
  "intro": "Someone wove this. Someone cut it, sewed it and checked the last button. We would like you to know them.",
  "photo": {
    "src": "/images/making/tailor.jpg",
    "alt": "Kief tailor working at the sewing machine",
    "width": 2400,
    "height": 2145
  },
  "sections": [
    {
      "title": "Our tailor",
      "text": "Cuts, sews and finishes each shirt, a few at a time."
    },
    {
      "title": "Our weavers",
      "text": "Turn yarn into cloth on a loom. The small changes in the weave are theirs."
    },
    {
      "title": "Our designers",
      "text": "Draw simple shapes in Sri Lanka that let the cloth speak."
    }
  ],
  "note": "Names and portraits will appear here as each person agrees to be shown.",
  "cta": {
    "label": "See how it is made",
    "href": "/process"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
