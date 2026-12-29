"use client";

import useReveal from "@/components/useReveal";
import Photo from "@/components/Photo";
import Image from "next/image";
import Link from "next/link";

export default function WhatIsKief() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* HERO */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal">What is Kief</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(2.75rem,6vw,5rem)", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em", marginTop: "1.5rem" }}>
          Transforming the plant into<br /><em>premium, wearable fashion.</em>
        </h1>
        <p className="text-muted reveal d2" style={{ fontSize: "clamp(1rem,1.3vw,1.125rem)", lineHeight: 1.9, marginTop: "2rem", maxWidth: "32rem" }}>
          Small-batch craft rooted in Sri Lankan artisanal production and natural materials.
        </p>
      </section>

      {/* FULL IMAGE */}
      <div className="container-clean"><Photo effect="settle" src="/images/fabric-1.jpg" alt="Green cloth with a Kief swing tag" width={2560} height={1707} sizes="(max-width:768px) 100vw, 80vw" /></div>

      {/* STORY */}
      <section className="spread spread-b">
        <figure className="spread-main"><Photo effect="focus" src="/images/making/tailor.jpg" alt="Kief tailor working at the sewing machine" width={2400} height={2145} sizes="(max-width:768px) 90vw, 60vw" /></figure>
        <h2 className="spread-title reveal">Some things<br />should <em>still<br />take time.</em></h2>
        <div className="spread-text reveal">
          <p className="eyebrow">Our story</p>
          <p>Most clothes are made to be fast. A weaver at a handloom cannot be. The cloth grows a little with every pass of the thread, and it carries the rhythm of whoever made it.</p>
          <p>Kief is Sri Lanka's first hemp-based fashion label.</p>
          <p>We started it to give that work a place in what people wear now. Handwoven cloth, simple shapes, and tailors who finish each shirt themselves.</p>
          <p>Every piece we make is one more reason for the craft to continue.</p>
        </div>
      </section>

      <hr className="rule" />

      {/* PRINCIPLES */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal" style={{ marginBottom: "0.5rem" }}>Principles</p>
        {[
          { num: "01", title: "Premium Minimalism", desc: "Stripping away excess to highlight silhouette and material." },
          { num: "02", title: "Slow Fashion", desc: "Rejecting seasonal trends in favor of timeless, durable pieces." },
          { num: "03", title: "Cultural Reinterpretation", desc: "Elevating cannabis into a design language — beyond function." },
        ].map((item, i) => (
          <div key={i} className={`reveal d${i + 1}`} style={{ display: "grid", gridTemplateColumns: "4rem 1fr", gap: "1.5rem", padding: "clamp(1.75rem,4vw,3rem) 0", borderTop: "1px solid rgba(240,237,232,0.05)", alignItems: "start" }}>
            <p className="font-serif" style={{ fontSize: "clamp(1.6rem,2.6vw,2.1rem)", fontWeight: 300, color: "var(--accent)", lineHeight: 1 }}>{item.num}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h2 className="font-serif" style={{ fontSize: "clamp(1.6rem,2.6vw,2.1rem)", fontWeight: 300 }}>{item.title}</h2>
              <p className="text-muted" style={{ fontSize: "clamp(1rem,1.3vw,1.125rem)", lineHeight: 1.85 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <hr className="rule" />

      <section className="container-clean section-padding" style={{ textAlign: "center" }}>
        <Link href="/process" className="kief-btn">See how it is made</Link>
      </section>
    </div>
  );
}
