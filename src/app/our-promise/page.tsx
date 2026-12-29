import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Our Promise", description: "A short list, so you can hold us to it.", alternates: { canonical: "/our-promise" } };

const page: Editorial = {
  "eyebrow": "Our Kief",
  "title": "What we",
  "accent": "promise.",
  "intro": "A short list, so you can hold us to it.",
  "photo": {
    "src": "/images/fabric-1.jpg",
    "alt": "Green cloth with a Kief swing tag",
    "width": 2560,
    "height": 1707
  },
  "sections": [
    {
      "title": "Small runs",
      "text": "We make a few pieces at a time. When a cycle is gone, it is gone."
    },
    {
      "title": "Hands, named and thanked",
      "text": "Weaving, cutting and sewing are skilled work. We want you to know it was done by people."
    },
    {
      "title": "30% goes back",
      "text": "30% of Cycle One profit goes to community work in Sri Lanka, and we will show what it paid for, with receipts."
    },
    {
      "title": "Straight answers",
      "text": "If we do not know something about our cloth, we will say so."
    }
  ],
  "cta": {
    "label": "Where the 30% goes",
    "href": "/community"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
