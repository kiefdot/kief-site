"use client";

import Image from "next/image";
import Link from "next/link";
import useReveal from "@/components/useReveal";

const steps = [
  { num: "01", title: "Fibre", desc: "Hemp grown in the highlands of Nepal, with minimal intervention." },
  { num: "02", title: "Cloth", desc: "Woven by hand on a loom. Small changes in the weave are the mark of the weaver, so we keep them." },
  { num: "03", title: "Design", desc: "Drawn in Sri Lanka by our own designers. Simple shapes that let the cloth speak." },
  { num: "04", title: "Make", desc: "Cut, sewn and finished by our tailors, a few shirts at a time." },
];

export default function Process() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      <section className="spread spread-c">
        <p className="eyebrow">Process</p>
        <h1 className="spread-title reveal">From source <em>to form.</em></h1>
        <figure className="spread-main"><Image className="whole" src="/images/processimg-1.jpg" alt="Weaver working at a wooden loom" width={2560} height={1707} sizes="100vw" priority /></figure>
      </section>

      {/* ── STEPS ─────────────────────────────────────────────────────── */}
      <section className="container-clean section-padding">
        {steps.map((item, i) => (
          <div
            key={item.num}
            className={`reveal d${Math.min(i + 1, 4)}`}
            style={{ display: "grid", gridTemplateColumns: "4rem 1fr", gap: "1.5rem", padding: "clamp(2rem,4vw,3rem) 0", borderTop: "1px solid rgba(240,237,232,0.05)", alignItems: "start" }}
          >
            <p className="font-serif" style={{ fontSize: "clamp(1.6rem,2.6vw,2.1rem)", fontWeight: 300, color: "var(--accent)", lineHeight: 1 }}>
              {item.num}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h2 className="font-serif" style={{ fontSize: "clamp(1.6rem,2.6vw,2.1rem)", fontWeight: 300 }}>
                {item.title}
              </h2>
              <p className="text-muted" style={{ fontSize: "clamp(1rem,1.3vw,1.125rem)", lineHeight: 1.9, maxWidth: "42rem" }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="container-clean" style={{ paddingBottom: "clamp(4rem,8vw,7rem)" }}>
        <Image className="whole reveal" src="/images/making/folds.jpg" alt="Folds of cut hemp cloth on the sewing table" width={2400} height={2037} sizes="(max-width:768px) 100vw, 46rem" style={{ maxWidth: "46rem", marginLeft: "auto" }} />
      </section>


      {/* ── CTA TO STORE ──────────────────────────────────────────────── */}
      <section className="container-clean section-padding" style={{ textAlign: "center" }}>
        <div className="reveal d3">
          <Link href="/store" className="kief-btn">See Cycle One</Link>
        </div>
      </section>

    </div>
  );
}
