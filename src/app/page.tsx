"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import useReveal from "@/components/useReveal";
import Photo from "@/components/Photo";
import JoinForm from "@/components/JoinForm";
import Gallery, { type GalleryPhoto } from "@/components/Gallery";

export default function Home() {
  useReveal();

  // ── Hero: single full-screen image (mainpic only) ─────────────────
  // The "slideshow" dots from before were the problem — removed.

  // ── From plant to shirt, shown in the sideways gallery ───────────
  const journey: GalleryPhoto[] = [
    { src: "/images/process1.png", alt: "Hemp plants growing in a field", ratio: 503 / 898, height: 66, lift: 1.1 },
    { src: "/images/process2.png", alt: "Harvested hemp fibre carried by hand", ratio: 515 / 898, height: 54, drop: 7, lift: 1.25 },
    { src: "/images/process3.png", alt: "Threads being worked by hand on a loom", ratio: 541 / 898, height: 66, drop: -2 },
    { src: "/images/process4.png", alt: "Scissors, thread and cloth in a woven basket", ratio: 545 / 898, height: 50, drop: -7, lift: 1.2 },
    { src: "/images/process5.png", alt: "Man wearing a dark Kief shirt in dappled light", ratio: 571 / 898, height: 66, lift: 1.6 },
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

      {/* ── FROM PLANT TO SHIRT ───────────────────────────────────────── */}
      <Gallery label="From hemp plant to finished shirt" photos={journey} />

      {/* ── STORY ─────────────────────────────────────────────────────── */}
      <section className="spread spread-a">
        <h2 className="spread-title reveal">Before it is<br />a shirt, <em>it is<br />hours at a loom.</em></h2>
        <figure className="spread-main"><Photo effect="focus" src="/images/processimg-1.jpg" alt="Weaver working at a wooden loom" width={2560} height={1707} sizes="(max-width:768px) 90vw, 65vw" /></figure>
        <div className="spread-text reveal">
          <p className="eyebrow">Made by hand</p>
          <p>Our cloth is woven by hand, so no two lengths are quite the same. A thread runs thicker here, the weave shifts a little there. We leave those marks in. They are how you know a person was here.</p>
          <Link href="/what-is-kief" className="kief-link">Read our story <span className="arrow">→</span></Link>
        </div>
        <figure className="spread-small reveal">
          <Photo effect="settle" src="/images/fabric-1.jpg" alt="Green cloth with a Kief swing tag" width={2560} height={1707} sizes="(max-width:768px) 70vw, 30vw" />
          <figcaption>Handcrafted in Sri Lanka.</figcaption>
        </figure>
      </section>

      <hr className="rule" />

      <section className="container-clean section-padding">
        <div className="grid-2" style={{ alignItems: "end" }}>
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

      <section className="container-clean section-padding home-note">
        <p className="eyebrow reveal">Behind the collection</p>
        <h2 className="reveal d1">Slow cloth, <em>steady hands.</em></h2>
        <p className="text-muted reveal d2">A loom sets its own pace. Our tailors keep to it, finishing a few shirts at a time.</p>
        <Link href="/our-makers" className="kief-link reveal">Meet our makers <span className="arrow">→</span></Link>
      </section>

      <section className="container-clean section-padding home-note">
        <p className="eyebrow reveal">Letters from the loom</p>
        <h2 className="reveal d1">Be first <em>to know.</em></h2>
        <p className="text-muted reveal d2">New releases, what is being woven, and where the 30% went. Ask us to remove you at any time.</p>
        <div className="reveal d3"><JoinForm source="Home page" /></div>
      </section>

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
