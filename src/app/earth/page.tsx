import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Earth", description: "Hemp has real advantages. We would rather give you a range than a slogan.", alternates: { canonical: "/earth" } };

const page: Editorial = {
  "eyebrow": "Our Kief",
  "title": "A lighter step,",
  "accent": "honestly told.",
  "intro": "Hemp has real advantages. We would rather give you a range than a slogan.",
  "photo": {
    "src": "/images/hemp-wide.jpg",
    "alt": "Raw hemp fibre",
    "width": 2560,
    "height": 1644
  },
  "sections": [
    {
      "title": "Water",
      "text": "A United Nations trade report (UNCTAD, 2022) quotes about 2,400 to 3,400 litres of water per kilogram of hemp, against about 9,700 for cotton. The figure changes with climate, soil and method."
    },
    {
      "title": "Making less",
      "text": "Small runs mean we are not left holding piles of unsold clothes."
    },
    {
      "title": "Wearing longer",
      "text": "The most useful thing a shirt can do is stay in your wardrobe."
    }
  ],
  "cta": {
    "label": "Why hemp",
    "href": "/hemp"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
