import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Women", description: "We are working on it. Join the list and we will write when it is ready.", alternates: { canonical: "/women" } };

const page: Editorial = {
  "eyebrow": "Coming soon",
  "title": "Women,",
  "accent": "in the making.",
  "intro": "We are working on it. Join the list and we will write when it is ready.",
  "cta": {
    "label": "Tell me when it arrives",
    "href": "/community#join"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
