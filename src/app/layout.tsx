import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import ScrollFx from "@/components/ScrollFx";
import Footer from "@/components/Footer";
import Popup from "@/components/Popup";
import { getSettings } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-sans",
  display: "swap",
});

// ✅ FULL SEO + PREVIEW + GOOGLE VERIFICATION
export const metadata: Metadata = {
  metadataBase: new URL("https://kiefdot.com"),

  ...pageMeta(
    "/",
    "Kief. | Handmade hemp and linen clothing from Sri Lanka",
    "Handwoven cloth, made into shirts by hand in Sri Lanka. Kief creates hemp and linen clothing in small runs. Cycle One is coming soon."
  ),

  // ✅ GOOGLE SEARCH CONSOLE VERIFICATION
  verification: {
    google: "Dku2zrlxJdEB3z_UYIKEX4gLtST404A7D8_GOHd2Lh0",
  },

  // ✅ FAVICON
  icons: {
    icon: "/favicon.ico",
  },

};

const org = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kiefdot.com/#brand",
      name: "Kief",
      url: "https://kiefdot.com",
      logo: "https://kiefdot.com/images/logo-v2.png",
      slogan: "From the Leaf, For the Life.",
      description: "Handmade hemp and linen clothing from Sri Lanka, made in small runs.",
      address: { "@type": "PostalAddress", addressCountry: "LK" },
      sameAs: ["https://instagram.com/kiefdot", "https://tiktok.com/@kiefdot", "https://facebook.com/kiefdot"],
    },
    { "@type": "WebSite", name: "Kief", url: "https://kiefdot.com", publisher: { "@id": "https://kiefdot.com/#brand" } },
  ],
};

export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Navigation />
        <ScrollFx />
        <main className="min-h-screen pt-16">
          {settings.announcement && <p className="announce">{settings.announcement}</p>}
          {children}</main>
        <Footer />
        {settings.popupOn && <Popup title={settings.popupTitle} text={settings.popupText} code={settings.popupCode} />}
      </body>
    </html>
  );
}