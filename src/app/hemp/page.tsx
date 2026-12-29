"use client";

import Image from "next/image";
import useReveal from "@/components/useReveal";
import { Note } from "@/components/Handmade";

export default function Hemp() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      {/*
        The decorative glow on the left was creating a very wide element on
        mobile (500px fixed width). Clamped to screen width below.
      */}
      <section className="container-clean" style={{ minHeight: "70vh", display: "flex", alignItems: "flex-end", paddingBottom: "clamp(3rem,8vw,6rem)", paddingTop: "clamp(5rem,9vw,8rem)", position: "relative", overflow: "hidden" }}>
        {/* thin left accent line */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "1px", background: "rgba(107,125,92,0.3)", pointerEvents: "none" }} />
        {/* glow — clamped to viewport width so it doesn't overflow on mobile */}
        <div style={{ position: "absolute", left: 0, top: 0, width: "min(500px, 100vw)", height: "100%", background: "radial-gradient(ellipse at left center, rgba(107,125,92,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <p className="eyebrow reveal" style={{ color: "var(--accent)" }}>Our first material</p>
          <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(4rem,14vw,11rem)", fontWeight: 300, lineHeight: 0.92, letterSpacing: "-0.03em" }}>Hemp</h1>
          <Note>first release coming soon</Note>
        </div>
      </section>

      <hr className="rule" />

      {/* ── WHY HEMP — text only, no images ───────────────────────────── */}
      <section className="container-clean section-padding">
        <div style={{ maxWidth: "44rem" }}>
          <div className="reveal" style={{ marginBottom: "1.5rem", display: "flex", alignItems: "baseline", gap: "1rem", flexWrap: "wrap" }}>
            <span className="font-serif" style={{ fontSize: "clamp(1.4rem,3vw,2.2rem)", fontWeight: 300, color: "var(--accent)" }}>The fibre</span>
          </div>
          <h2 className="font-serif reveal d1" style={{ fontSize: "clamp(1.7rem,4vw,3rem)", fontWeight: 300, lineHeight: 1.15, marginBottom: "2rem" }}>
            One of the oldest,<br /><em>most resilient fibres.</em>
          </h2>
          <p className="text-muted reveal d2" style={{ fontSize: "clamp(0.85rem,1.1vw,0.95rem)", lineHeight: 1.9, marginBottom: "2rem" }}>
            Hemp requires very little water, restores soil health, and produces a fabric that strengthens with time.
          </p>
          <div className="reveal d3" style={{ display: "flex", flexDirection: "column", borderTop: "1px solid var(--rule)" }}>
            {[
              { n: "01", label: "Breathable & thermoregulating" },
              { n: "02", label: "Highly durable and long-lasting" },
              { n: "03", label: "Minimally processed" },
            ].map((p) => (
              <div key={p.n} style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "1.5rem", padding: "1.25rem 0", borderBottom: "1px solid var(--rule)", alignItems: "center" }}>
                <span className="font-serif" style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "var(--accent)" }}>{p.n}</span>
                <span style={{ fontSize: "clamp(0.85rem,1.1vw,0.95rem)", letterSpacing: "0.02em" }}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WIDE IMAGE ────────────────────────────────────────────────── */}
      <section data-fx="drift" className="img-zoom reveal" style={{ position: "relative", height: "clamp(260px,50vw,560px)" }}>
        <Image src="/images/hemp-wide.jpg" alt="Hemp fabric" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(14,13,11,0.25)" }} />
      </section>

    </div>
  );
}
