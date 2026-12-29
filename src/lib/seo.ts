import type { Metadata } from "next";

// Title, description, canonical address and share preview for one page.
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Kief", type: "website", locale: "en_LK", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Kief hemp clothing from Sri Lanka" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image.jpg"] },
  };
}
