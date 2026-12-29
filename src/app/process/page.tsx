"use client";

import Image from "next/image";
import Link from "next/link";
import useReveal from "@/components/useReveal";
import { Note } from "@/components/Handmade";

const steps = [
  { num: "01", title: "Fibre", desc: "Hemp grown in the highlands of Nepal, with minimal intervention." },
  { num: "02", title: "Cloth", desc: "Woven by trusted suppliers. We choose each fabric for texture and strength." },
  { num: "03", title: "Design", desc: "Shaped in Sri Lanka by our own designers, simple and made to last." },
  { num: "04", title: "Make", desc: "Sewn by hand in small runs." },
];

export default function Process() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal">Process</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(2.4rem,5.5vw,4.5rem)", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em", marginTop: "1.5rem" }}>
          From Source<br /><em>to Form.</em>
        </h1>
        <Note>four steps, many hands.</Note>
      </section>

      <hr className="rule" />

      {/* ── STEPS ─────────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        {steps.map((item, i) => (
          <div
            key={item.num}
            className={`reveal d${Math.min(i + 1, 4)}`}
            style={{ display: "grid", gridTemplateColumns: "4rem 1fr", gap: "1.5rem", padding: "clamp(2rem,4vw,3rem) 0", borderTop: "1px solid rgba(240,237,232,0.05)", alignItems: "start" }}
          >
            <p className="font-serif" style={{ fontSize: "clamp(1.6rem,3vw,2.5rem)", fontWeight: 300, color: "var(--accent)", lineHeight: 1 }}>
              {item.num}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h2 className="font-serif" style={{ fontSize: "clamp(1.3rem,3vw,2rem)", fontWeight: 300 }}>
                {item.title}
              </h2>
              <p className="text-muted" style={{ fontSize: "clamp(0.85rem,1.1vw,0.95rem)", lineHeight: 1.9, maxWidth: "42rem" }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ── FULL IMAGE — processimg-1.png ─────────────────────────────── */}
      {/*
        FIX: processimg-1 was failing because Next.js Image needs a known
        width/height or fill. Using fill with a fixed-height container works
        reliably regardless of the original image dimensions.
        File must be at: /public/images/processimg-1.png
      */}
      <section data-fx="drift" className="reveal" style={{ position: "relative", height: "clamp(280px,50vw,560px)", overflow: "hidden" }}>
        <Image
          src="/images/processimg-1.jpg"
          alt="Kief hemp production"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(14,13,11,0.3)" }} />
      </section>

      {/* ── CTA TO STORE ──────────────────────────────────────────────── */}
      <section className="container-clean section-padding" style={{ textAlign: "center" }}>
        <div className="reveal d3">
          <Link
            href="/store"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", fontFamily: "var(--font-sans,'DM Sans',sans-serif)", fontSize: "9px", letterSpacing: "0.35em", textTransform: "uppercase", color: "#ffffff", background: "var(--accent)", padding: "1rem 2.5rem", textDecoration: "none", transition: "opacity .25s" }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Shop Cycle One →
          </Link>
        </div>
      </section>

    </div>
  );
}
