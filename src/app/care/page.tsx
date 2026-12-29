import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Care", description: "Hemp is a strong fibre that softens as you wear it. A little care goes a long way. Your shirt's own care label comes first.", alternates: { canonical: "/care" } };

const page: Editorial = {
  "eyebrow": "Care",
  "title": "Wash gently,",
  "accent": "keep for years.",
  "intro": "Hemp is a strong fibre that softens as you wear it. A little care goes a long way. Your shirt's own care label comes first.",
  "sections": [
    {
      "title": "Washing",
      "text": "Cool water, mild soap, with similar colours. Skip the bleach."
    },
    {
      "title": "Drying",
      "text": "Hang it in the shade. Harsh sun fades colour, and a hot dryer is hard on the weave."
    },
    {
      "title": "Ironing",
      "text": "Iron while it is still a little damp. Creases are part of the cloth, so you do not have to chase every one."
    },
    {
      "title": "Keeping",
      "text": "Put it away clean and completely dry, somewhere with air."
    }
  ],
  "cta": {
    "label": "Read the journal",
    "href": "/journal/caring-for-hemp"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
