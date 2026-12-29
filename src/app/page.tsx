"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import useReveal from "@/components/useReveal";

export default function Home() {
  useReveal();

  // ── Hero: single full-screen image (mainpic only) ─────────────────
  // The "slideshow" dots from before were the problem — removed.

  // ── Process strip: 5 images, swipeable on mobile ─────────────────
  const processImages: { src: string; alt: string; lift?: number }[] = [
    { src: "/images/process1.png", alt: "Hemp plants growing in a field", lift: 1.4 },
    { src: "/images/process2.png", alt: "Harvested hemp fibre carried by hand", lift: 1.25 },
    { src: "/images/process3.png", alt: "Threads being worked by hand on a loom" },
    { src: "/images/process4.png", alt: "Scissors, thread and cloth in a woven basket", lift: 1.2 },
    { src: "/images/process5.png", alt: "Man wearing a dark Kief shirt in dappled light", lift: 1.6 },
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
      <section data-fx="hero" style={{ height: "calc(100svh - 4rem)", position: "relative", overflow: "hidden" }}>
        <picture>
          <source media="(max-width: 768px)" srcSet={mobileHero.srcSet} sizes="100vw" />
          <img {...desktopHero} alt="Man wearing a Kief hemp shirt" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </picture>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,13,11,0.62) 0%, rgba(14,13,11,0) 45%, rgba(14,13,11,0) 80%, rgba(14,13,11,0.35) 100%)" }} />

        {/* logo + tagline */}
        <div className="hero-mark" style={{ position: "absolute", bottom: "clamp(2.5rem,6vw,5rem)", left: "clamp(1.5rem,5vw,5rem)" }}>
          <h1 className="sr-only">Kief: handmade hemp and linen clothing from Sri Lanka</h1>
          <div className="animate-blur-in">
            <Image src="/images/logo-v2.png" alt="Kief" width={220} height={80} priority
              style={{ width: "clamp(120px,16vw,220px)", height: "auto" }} />
          </div>
          <p className="eyebrow animate-blur-in delay-2" style={{ color: "rgba(240,237,232,0.9)", marginTop: "1rem" }}>
            From the Leaf, For the Life.
          </p>
          <Link href="/store" className="kief-link animate-blur-in delay-3" style={{ marginTop: "1.75rem" }}>See Cycle One <span className="arrow">→</span></Link>
        </div>

        {/* scroll indicator */}
        <div className="animate-blur-in delay-3" style={{ position: "absolute", bottom: "clamp(2.5rem,6vw,5rem)", right: "clamp(1.5rem,5vw,5rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ width: "1px", height: "48px", background: "rgba(240,237,232,0.15)", display: "block" }} />
          <span className="eyebrow" style={{ color: "rgba(240,237,232,0.7)", writingMode: "vertical-rl", letterSpacing: "0.18em" }}>Scroll</span>
        </div>
      </section>

      {/* ── PHILOSOPHY ────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <div style={{ maxWidth: "40rem" }}>
          <p className="eyebrow reveal">Philosophy</p>
          <p className="font-serif reveal d1" style={{ fontSize: "clamp(2.75rem,5vw,4.5rem)", fontWeight: 300, lineHeight: 1.15, marginTop: "1.5rem" }}>
            Built slowly.<br />
            Released briefly.
          </p>
          <p className="text-muted reveal d2" style={{ marginTop: "1.5rem" }}>Hemp and linen shirts, made by hand in Sri Lanka.</p>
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
            font-size: 12px;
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

        <div className="process-strip">
          {processImages.map((img, i) => (
            <div key={i} className="ps-item img-zoom">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 80vw, 20vw"
                style={{ objectFit: "cover", filter: img.lift ? `brightness(${img.lift})` : undefined }}
              />
              <span className="ps-label">0{i + 1}</span>
            </div>
          ))}
        </div>

        {/* mobile scroll hint */}
        <p style={{ textAlign: "center", fontFamily: "var(--font-sans,'DM Sans',sans-serif)", fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(240,237,232,0.6)", padding: "0.75rem 0" }}
          className="mobile-only">
          Swipe to explore
        </p>
      </section>

      {/* ── STORY ─────────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <div style={{ maxWidth: "44rem" }}>
          <p className="eyebrow reveal" style={{ marginBottom: "1.5rem" }}>Made by hand</p>
          <h2 className="font-serif reveal d1" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, lineHeight: 1.15 }}>
            Before it is a shirt,<br /><em>it is hours at a loom.</em>
          </h2>
          <p className="text-muted reveal d2" style={{ marginTop: "1.75rem" }}>
            Our cloth is woven by hand, so no two lengths are quite the same. A thread runs thicker here, the weave shifts a little there. We leave those marks in. They are how you know a person was here.
          </p>
          <Link href="/what-is-kief" className="kief-link reveal d3" style={{ marginTop: "2.25rem" }}>Read our story <span className="arrow">→</span></Link>
        </div>
      </section>

      <hr className="rule" />

      <section className="container-clean section-padding">
        <div className="grid-2">
          <div>
            <h2 className="font-serif reveal" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, marginBottom: "1.5rem" }}>Made in small runs.</h2>
            <Link href="/process" className="kief-link reveal">How it is made <span className="arrow">→</span></Link>
          </div>
          <div>
            <h2 className="font-serif reveal" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, marginBottom: "1.5rem" }}>30% goes back.</h2>
            <Link href="/community" className="kief-link reveal">Where it goes <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <Link href="/store" data-fx="drift" className="img-zoom reveal" style={{ position: "relative", height: "clamp(280px,45vw,520px)", display: "block" }}>
        <Image src="/images/collection.png" alt="Cycle One" fill sizes="100vw" quality={90} style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,13,11,0.9), rgba(14,13,11,0.35) 60%, rgba(14,13,11,0) 95%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: "clamp(2rem,4vw,3.5rem)", gap: "0.9rem" }}>
          <p className="eyebrow" style={{ color: "rgba(240,237,232,0.85)" }}>Coming soon</p>
          <p className="font-serif" style={{ fontSize: "clamp(2.75rem,5vw,4.5rem)", fontWeight: 300, letterSpacing: "0.02em" }}>Cycle One</p>
          <span className="kief-link" style={{ pointerEvents: "none" }}>
            See the collection <span className="arrow">→</span>
          </span>
        </div>
      </Link>

      {/* ── COMING SOON ───────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <h2 className="font-serif reveal" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, marginBottom: "2.5rem" }}>Next on the table.</h2>
        <div className="grid-2" style={{ gap: "1.5rem" }}>
          {[
            { name: "Linen", href: "/linen", src: "/images/linen.png", alt: "Folded linen cloth" },
            { name: "Accessories", href: "/accessories", src: "/images/hemp.png", alt: "Hemp twine and woven hemp cloth" },
          ].map((s, i) => (
            <Link key={s.name} href={s.href} data-fx="drift" className={`soon-card img-zoom reveal d${i + 1}`}>
              <Image src={s.src} alt={s.alt} fill sizes="(max-width:768px) 100vw, 50vw" style={{ objectFit: "cover", filter: "brightness(1.35)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,13,11,0.92), rgba(14,13,11,0.55) 28%, rgba(14,13,11,0) 60%)" }} />
              <div className="label">
                <p className="font-serif" style={{ fontSize: "clamp(2rem,3vw,2.75rem)", fontWeight: 300, lineHeight: 1.1 }}>{s.name}</p>
                <p className="eyebrow" style={{ color: "#c8b79b", marginTop: "0.75rem" }}>Coming soon</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
