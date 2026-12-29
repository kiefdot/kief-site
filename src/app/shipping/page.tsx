import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Shipping", description: "We plan to send Kief to the United Kingdom and Canada. International orders are not open yet.", alternates: { canonical: "/shipping" } };

const page: Editorial = {
  "eyebrow": "Shipping",
  "title": "From Sri Lanka,",
  "accent": "to the UK and Canada.",
  "intro": "We plan to send Kief to the United Kingdom and Canada. International orders are not open yet.",
  "sections": [
    {
      "title": "Sri Lanka",
      "text": "Message us on WhatsApp to ask about an order."
    },
    {
      "title": "United Kingdom",
      "text": "Planned. We will show the full price, including UK taxes, before we open."
    },
    {
      "title": "Canada",
      "text": "Planned. Import tax or duty may be collected on delivery."
    }
  ],
  "cta": {
    "label": "Hear when we open",
    "href": "/community#join"
  }
};

export default function Page() {
  return <EditorialPage {...page} />;
}
