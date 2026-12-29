"use client";

import useReveal from "@/components/useReveal";
import { Stitch, Note, ShirtSketch } from "@/components/Handmade";

const items = [
  { name: "Himal", description: "Quiet, grounded and enduring." },
  { name: "Terra", description: "Warm, raw and textured, like the earth." },
  { name: "Fog",   description: "Soft, muted and understated." },
];

export default function Store() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      <section className="container-clean section-padding">
        <p className="eyebrow reveal" style={{ marginBottom: "1.25rem" }}>The Circle of Fifteen</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 300, lineHeight: 0.95, color: "var(--accent)" }}>Cycle One.</h1>
        <p className="text-muted reveal d2" style={{ marginTop: "1.5rem" }}>Three designs, five of each. Once they are gone, they do not return.</p>
      </section>

      <Stitch />

      <section className="container-clean" style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="grid-3" style={{ background: "transparent" }}>
          {items.map((item, i) => (
            <a key={item.name} href="https://instagram.com/kiefdot" target="_blank" rel="noopener noreferrer" className={`tag reveal d${i + 1}`}>
              <div style={{ aspectRatio: "1/1", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1.5rem" }}>
                <ShirtSketch />
              </div>
              <div style={{ padding: "0 1.75rem 2rem", textAlign: "center" }}>
                <p className="font-serif" style={{ fontSize: "2rem" }}>{item.name}</p>
                <p style={{ fontSize: "0.9rem", marginTop: "0.4rem" }}>{item.description}</p>
                <p style={{ fontFamily: "var(--font-hand), cursive", fontSize: "1.4rem", marginTop: "0.75rem" }}>5 pieces</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section style={{ textAlign: "center", padding: "2rem 1.5rem 6rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
        <Note>photos coming soon. say hello in the meantime.</Note>
        <a href="https://wa.me/94721542069" target="_blank" rel="noopener noreferrer" className="kief-link">Ask on WhatsApp <span className="arrow">→</span></a>
      </section>
    </div>
  );
}
