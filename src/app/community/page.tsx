"use client";

import useReveal from "@/components/useReveal";
import { Stitch, Note } from "@/components/Handmade";

export default function Community() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <section className="container-clean section-padding">
        <p className="eyebrow reveal">Community</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(2.6rem,6vw,5rem)", fontWeight: 300, lineHeight: 1.05, marginTop: "1.5rem" }}>
          30% of Cycle One profit<br /><em>goes back.</em>
        </h1>
        <p className="text-muted reveal d2" style={{ marginTop: "2rem", maxWidth: "30rem" }}>
          It goes to community work in Sri Lanka. We will show what it paid for, with receipts.
        </p>
        <div style={{ marginTop: "2rem" }}><Note>small, real and written down.</Note></div>
      </section>

      <Stitch />

      <section className="container-clean section-padding" style={{ textAlign: "center" }}>
        <div style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <p className="eyebrow reveal" style={{ marginBottom: "1.5rem" }}>Community Access</p>
          <h3 className="font-serif reveal d1" style={{ fontSize: "clamp(1.7rem,4vw,3rem)", fontWeight: 300, lineHeight: 1.15, marginBottom: "1rem" }}>
            Join the Kief Community.
          </h3>
          <p className="text-muted reveal d2" style={{ fontSize: "clamp(0.85rem,1.1vw,0.95rem)", lineHeight: 1.9, marginBottom: "2.5rem" }}>
            News on releases and where the money went.
          </p>
          <form
            action="https://formspree.io/f/myknorrq"
            method="POST"
            className="reveal d3"
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0" }}
          >
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="Your email address"
              style={{ flex: "1 1 200px", maxWidth: "100%", padding: "0.9rem 1rem", background: "transparent", border: "1px solid rgba(240,237,232,0.08)", fontFamily: "var(--font-sans,'DM Sans',sans-serif)", fontSize: "clamp(0.85rem,1.1vw,0.95rem)", fontWeight: 300, color: "var(--fg)", outline: "none" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(240,237,232,0.25)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(240,237,232,0.08)")}
            />
            <button
              type="submit"
              style={{ flex: "0 0 auto", padding: "0.9rem 2rem", background: "var(--accent)", color: "#ffffff", fontFamily: "var(--font-sans,'DM Sans',sans-serif)", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", border: "none", cursor: "pointer", transition: "opacity .25s" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Join
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
