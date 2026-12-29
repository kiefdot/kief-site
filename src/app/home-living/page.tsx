import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Home & Living", description: "The same honest cloth for the table, the bed and the rooms between.", alternates: { canonical: "/home-living" } };

const page: Editorial = {
  "eyebrow": "Coming soon",
  "title": "Hemp,",
  "accent": "at home.",
  "intro": "The same honest cloth for the table, the bed and the rooms between.",
  "sections": [
    {
      "title": "Table",
      "text": "Coming soon."
    },
    {
      "title": "Bed",
      "text": "Coming soon."
    },
    {
      "title": "Room",
      "text": "Coming soon."
    }
  ],
  "cta": {
    "label": "Tell me when it arrives",
    "href": "/community#join"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
