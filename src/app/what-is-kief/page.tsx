"use client";

import Image from "next/image";
import useReveal from "@/components/useReveal";
import Link from "next/link";
import { Stitch, Note } from "@/components/Handmade";

export default function WhatIsKief() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* HERO */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal">What is Kief</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(2.2rem,5.5vw,4.5rem)", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em", marginTop: "1.5rem" }}>
          Transforming the plant into<br /><em>premium, wearable fashion.</em>
        </h1>
        <p className="text-muted reveal d2" style={{ fontSize: "clamp(0.9rem,1.5vw,1rem)", lineHeight: 1.9, marginTop: "2rem", maxWidth: "32rem" }}>
          Small-batch craft rooted in Sri Lankan artisanal production and natural materials.
        </p>
      </section>

      {/* FULL IMAGE */}
      <section data-fx="drift" className="img-zoom reveal" style={{ position: "relative", height: "clamp(260px,50vw,560px)" }}>
        <Image src="/images/fabric-1.png" alt="Kief fabric" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(14,13,11,0.3)" }} />
      </section>

      {/* PRINCIPLES */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal" style={{ marginBottom: "0.5rem" }}>Principles</p>
        {[
          { num: "01", title: "Premium Minimalism", desc: "Stripping away excess to highlight silhouette and material." },
          { num: "02", title: "Slow Fashion", desc: "Rejecting seasonal trends in favor of timeless, durable pieces." },
          { num: "03", title: "Cultural Reinterpretation", desc: "Elevating cannabis into a design language — beyond function." },
        ].map((item, i) => (
          <div key={i} className={`reveal d${i + 1}`} style={{ display: "grid", gridTemplateColumns: "4rem 1fr", gap: "1.5rem", padding: "clamp(1.75rem,4vw,3rem) 0", borderTop: "1px solid rgba(240,237,232,0.05)", alignItems: "start" }}>
            <p className="font-serif" style={{ fontSize: "clamp(1.6rem,3vw,2.5rem)", fontWeight: 300, color: "var(--accent)", lineHeight: 1 }}>{item.num}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h2 className="font-serif" style={{ fontSize: "clamp(1.3rem,3vw,2rem)", fontWeight: 300 }}>{item.title}</h2>
              <p className="text-muted" style={{ fontSize: "clamp(0.85rem,1.1vw,0.95rem)", lineHeight: 1.85 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <hr className="rule" />

      <Stitch />

      <section className="container-clean section-padding" style={{ textAlign: "center" }}>
        <Note>no restocks. no repeats.</Note>
        <Link href="/store" className="kief-link" style={{ marginTop: "2rem" }}>See Cycle One <span className="arrow">→</span></Link>
      </section>
    </div>
  );
}
