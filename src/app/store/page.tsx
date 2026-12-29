"use client";

import useReveal from "@/components/useReveal";
import JoinForm from "@/components/JoinForm";

const items = [
  { name: "Himal", description: "Inspired by elevation and stillness. A piece shaped by quiet strength — minimal, grounded, and enduring.", count: "0/5" },
  { name: "Terra", description: "Rooted in earth. Warm, raw, and textured — reflecting the natural irregularities of the material itself.", count: "0/5" },
  { name: "Fog",   description: "Soft, muted, and transitional. A piece that sits between presence and absence — subtle but intentional.", count: "0/5" },
];

export default function Store() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* HEADER */}
      <section className="container-clean section-padding" style={{ borderBottom: "1px solid rgba(240,237,232,0.05)" }}>
        <p className="reveal" style={{ fontFamily: "var(--sans)", fontSize: "13px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "1.25rem" }}>
          The Circle of Fifteen
        </p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.03em", color: "var(--accent)" }}>
          Cycle One.
        </h1>
        <p className="reveal d2" style={{ fontFamily: "var(--sans)", fontSize: "13px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginTop: "1.5rem" }}>
          Limited Release
        </p>
      </section>

      {/* PRODUCTS — 3-col desktop → 1-col mobile */}
      <section>
        <div className="grid-3">
          {items.map((item, i) => (
            <a
              key={item.name}
              href="#join"
              aria-label={`${item.name}: join the list to hear when it opens`}
              className={`reveal d${i + 1}`}
              style={{ background: "var(--bg)", display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit" }}
            >
              {/* square placeholder — 1:1 on all screen sizes */}
              <div style={{ position: "relative", aspectRatio: "1/1", background: "rgba(240,237,232,0.025)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ fontFamily: "var(--sans)", fontSize: "13px", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(240,237,232,0.6)" }}>
                  Coming Soon
                </p>
              </div>

              <div style={{ padding: "1.5rem clamp(1.25rem,3vw,2rem) 2rem", display: "flex", flexDirection: "column", gap: "0.6rem", borderTop: "1px solid rgba(240,237,232,0.05)" }}>
                <p className="font-serif" style={{ fontSize: "clamp(1.75rem,3vw,2.25rem)", fontWeight: 300 }}>{item.name}</p>
                <p className="text-muted" style={{ fontSize: "1rem", lineHeight: 1.85 }}>{item.description}</p>
                <p className="font-serif" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--accent)", marginTop: "0.4rem" }}>{item.count}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER BAND */}
      <section id="join" style={{ scrollMarginTop: "4rem", borderTop: "1px solid rgba(240,237,232,0.05)", padding: "clamp(4rem,8vw,7rem) 0", textAlign: "center" }}>
        <div className="container-clean">
          <p className="eyebrow reveal" style={{ marginBottom: "2rem" }}>Availability</p>
          <p className="font-serif reveal d1" style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 300, maxWidth: "32ch", margin: "0 auto 1.5rem", lineHeight: 1.3 }}>
            Each variation is limited to five pieces.<br /><em>Once sold out, it will not return.</em>
          </p>
          <p className="text-muted reveal d2" style={{ marginBottom: "1.75rem" }}>Be the first to know when Cycle One opens.</p>
          <div className="reveal d2">
            <JoinForm source="Store page" />
            <a href="https://wa.me/94721542069" target="_blank" rel="noopener noreferrer" className="kief-link" style={{ marginTop: "2rem" }}>Ask us on WhatsApp <span className="arrow">→</span></a>
          </div>
        </div>
      </section>

    </div>
  );
}
