"use client";

import useReveal from "@/components/useReveal";
import Showcase from "@/components/Showcase";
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
      <Showcase src="/images/fabric-1.jpg" alt="Green cloth with a Kief swing tag" ratio={1.5} />

      {/* STORY */}
      <section className="container-clean section-padding">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
          <p className="eyebrow reveal" style={{ marginBottom: "1.5rem" }}>Our story</p>
          <h2 className="font-serif reveal d1" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, lineHeight: 1.15 }}>
            Some things should<br /><em>still take time.</em>
          </h2>
          <div className="text-muted reveal d2" style={{ marginTop: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <p>Most clothes are made to be fast. A weaver at a handloom cannot be. The cloth grows a little with every pass of the thread, and it carries the rhythm of whoever made it.</p>
            <p>We started Kief to give that work a place in what people wear now. Handwoven cloth, simple shapes, and tailors who finish each shirt themselves.</p>
            <p>Every piece we make is one more reason for the craft to continue.</p>
          </div>
          </div>
          <Image className="whole reveal d2" src="/images/making/tailor.jpg" alt="Kief tailor working at the sewing machine" width={2400} height={2145} sizes="(max-width:768px) 100vw, 45vw" />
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
