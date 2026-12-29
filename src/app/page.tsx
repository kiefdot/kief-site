"use client";

import Image, { getImageProps } from "next/image";
import { Stitch, Note } from "@/components/Handmade";
import Link from "next/link";
import useReveal from "@/components/useReveal";

export default function Home() {
  useReveal();

  // ── Hero: single full-screen image (mainpic only) ─────────────────
  // The "slideshow" dots from before were the problem — removed.

  // ── Process strip: 5 images, swipeable on mobile ─────────────────
  const processImages = [
    { src: "/images/process1.png", alt: "Hemp garment production step 1 — Kief Sri Lanka" },
    { src: "/images/process2.png", alt: "Hemp garment production step 2 — Kief Sri Lanka" },
    { src: "/images/process3.png", alt: "Hemp garment production step 3 — Kief Sri Lanka" },
    { src: "/images/process4.png", alt: "Hemp garment production step 4 — Kief Sri Lanka" },
    { src: "/images/process5.png", alt: "Hemp garment production step 5 — Kief Sri Lanka" },
  ];

  const { props: desktopHero } = getImageProps({ src: "/images/mainpic.png", alt: "", width: 1920, height: 1080, sizes: "100vw", priority: true });
  const { props: { srcSet: mobileSet } } = getImageProps({ src: "/images/mainpic-mobile.png", alt: "", width: 1400, height: 2100, sizes: "100vw" });
  const mobileHero = { srcSet: mobileSet };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* ── HERO — desktop: mainpic.png  |  mobile: mainpic-mobile.png ── */}
      {/*
        Two images stacked — CSS hides one depending on screen width.
        Name your portrait/mobile crop: /public/images/mainpic-mobile.png
        If you don't have a mobile crop yet, both will show mainpic.png
        and you can swap the src in later without touching any other code.
      */}
      <section data-fx="hero" style={{ height: "100svh", position: "relative", overflow: "hidden" }}>
        <picture>
          <source media="(max-width: 768px)" srcSet={mobileHero.srcSet} sizes="100vw" />
          <img {...desktopHero} alt="Man wearing a Kief hemp shirt" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </picture>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,13,11,0.72) 0%, rgba(14,13,11,0.12) 55%, rgba(14,13,11,0.28) 100%)" }} />

        {/* logo + tagline */}
        <div className="hero-mark" style={{ position: "absolute", bottom: "clamp(2.5rem,6vw,5rem)", left: "clamp(1.5rem,5vw,5rem)" }}>
          <h1 className="sr-only">Kief: hemp and linen clothing from Sri Lanka</h1>
          <div className="animate-blur-in">
            <Image src="/images/logo-v2.png" alt="Kief" width={220} height={80} priority
              style={{ width: "clamp(120px,16vw,220px)", height: "auto" }} />
          </div>
          <p className="eyebrow animate-blur-in delay-2" style={{ color: "rgba(240,237,232,0.45)", marginTop: "1rem" }}>
            From the Leaf, For the Life.
          </p>
        </div>

        {/* scroll indicator */}
        <div className="animate-blur-in delay-3" style={{ position: "absolute", bottom: "clamp(2.5rem,6vw,5rem)", right: "clamp(1.5rem,5vw,5rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ width: "1px", height: "48px", background: "rgba(240,237,232,0.15)", display: "block" }} />
          <span className="eyebrow" style={{ color: "rgba(240,237,232,0.2)", writingMode: "vertical-rl", letterSpacing: "0.25em" }}>Scroll</span>
        </div>
      </section>

      {/* ── PHILOSOPHY ────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <div style={{ maxWidth: "36rem" }}>
          <p className="eyebrow reveal">Philosophy</p>
          <p className="font-serif" data-fx="words" style={{ fontSize: "clamp(2.4rem,5.5vw,4rem)", fontWeight: 300, lineHeight: 1.15, marginTop: "1.5rem" }}>
            <span style={{ "--i": 0 } as React.CSSProperties}>Built slowly.</span>
            <span style={{ "--i": 1 } as React.CSSProperties}>Released briefly.</span>
          </p>
          <p className="text-muted reveal d2" style={{ marginTop: "1.5rem" }}>Hemp and linen shirts, designed and sewn by hand in Sri Lanka.</p>
          <div style={{ marginTop: "2rem" }}><Note>fifteen shirts. each one numbered.</Note></div>
        </div>
      </section>

      {/* ── PROCESS IMAGE STRIP ───────────────────────────────────────── */}
      {/* Desktop: 5 images side by side fixed strip                      */}
      {/* Mobile:  horizontal scroll / swipe                              */}
      <section>
        <style dangerouslySetInnerHTML={{ __html: `
          .process-strip {
            display: flex;
            gap: 0;
            overflow: hidden;
          }
          .process-strip .ps-item {
            position: relative;
            flex: 1;
            min-width: 0;
            height: clamp(260px, 40vw, 520px);
            overflow: hidden;
            cursor: pointer;
          }
          .process-strip .ps-item img {
            transition: transform 1.1s cubic-bezier(0.16,1,0.3,1) !important;
          }
          .process-strip .ps-item:hover img {
            transform: scale(1.06) !important;
          }
          /* label overlay */
          .process-strip .ps-label {
            position: absolute;
            bottom: 1.25rem;
            left: 1.25rem;
            font-family: var(--font-sans, 'DM Sans', sans-serif);
            font-size: 8px;
            letter-spacing: 0.35em;
            text-transform: uppercase;
            color: rgba(240,237,232,0.5);
            opacity: 0;
            transition: opacity 0.3s;
          }
          .process-strip .ps-item:hover .ps-label { opacity: 1; }

          /* ── MOBILE: horizontal scroll strip ── */
          @media (max-width: 768px) {
            .process-strip {
              overflow-x: auto;
              scroll-snap-type: x mandatory;
              -webkit-overflow-scrolling: touch;
              scrollbar-width: none;
              gap: 2px;
            }
            .process-strip::-webkit-scrollbar { display: none; }
            .process-strip .ps-item {
              flex: 0 0 80vw;
              min-width: 80vw;
              height: 60vw;
              scroll-snap-align: start;
            }
          }
        ` }} />

        <div className="process-strip" data-fx="strip">
          {processImages.map((img, i) => (
            <div key={i} className="ps-item img-zoom" style={{ "--i": i } as React.CSSProperties}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 80vw, 20vw"
                style={{ objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "rgba(14,13,11,0.15)" }} />
              <span className="ps-label">0{i + 1}</span>
            </div>
          ))}
        </div>

        {/* mobile scroll hint */}
        <p style={{ textAlign: "center", fontFamily: "var(--font-sans,'DM Sans',sans-serif)", fontSize: "8px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(240,237,232,0.2)", padding: "0.75rem 0" }}
          className="mobile-only">
          Swipe to explore
        </p>
      </section>

      <Stitch />

      <section className="container-clean section-padding">
        <div className="grid-2">
          <div>
            <h2 className="font-serif reveal" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 300, marginBottom: "1.5rem" }}>Made in small runs.</h2>
            <Link href="/process" className="kief-link reveal">How it is made <span className="arrow">→</span></Link>
          </div>
          <div>
            <h2 className="font-serif reveal" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 300, marginBottom: "1.5rem" }}>30% goes back.</h2>
            <Link href="/community" className="kief-link reveal">Community <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <Link href="/store" data-fx="drift" className="img-zoom reveal" style={{ position: "relative", height: "clamp(280px,45vw,520px)", display: "block" }}>
        <Image src="/images/collection.png" alt="Cycle One" fill sizes="100vw" quality={90} style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(14,13,11,0.55)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
          <p className="eyebrow" style={{ color: "rgba(240,237,232,0.35)" }}>Coming soon</p>
          <p className="font-serif" style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 300, letterSpacing: "0.02em" }}>Cycle One</p>
          <span className="kief-link" style={{ pointerEvents: "none" }}>
            Shop the Collection <span className="arrow">→</span>
          </span>
        </div>
      </Link>

      {/* ── COMING SOON ───────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <h2 className="font-serif reveal" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 300, marginBottom: "2.5rem" }}>Next on the table.</h2>
        <div className="grid-2" style={{ gap: "1.5rem" }}>
          {[
            { name: "Linen", href: "/linen", src: "/images/linen.png", alt: "Folded linen cloth" },
            { name: "Accessories", href: "/accessories", src: "/images/hemp.png", alt: "Hemp twine and woven hemp cloth" },
          ].map((s, i) => (
            <Link key={s.name} href={s.href} data-fx="drift" className={`soon-card img-zoom reveal d${i + 1}`}>
              <Image src={s.src} alt={s.alt} fill sizes="(max-width:768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,13,11,0.85), rgba(14,13,11,0.1) 65%)" }} />
              <div className="label">
                <p className="font-serif" style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 300, lineHeight: 1.1 }}>{s.name}</p>
                <p style={{ fontFamily: "var(--font-hand), cursive", fontSize: "1.4rem", color: "#d8c9aa" }}>coming soon</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
