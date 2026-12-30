"use client";

import useReveal from "@/components/useReveal";
import PdfPreview from "@/components/PdfPreview";
import Photo from "@/components/Photo";
import JoinForm from "@/components/JoinForm";

export default function Community() {
  useReveal();

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <section className="container-clean section-padding">
        <p className="eyebrow reveal">Community</p>
        <h1 className="font-serif reveal d1" style={{ fontSize: "clamp(2.75rem,6vw,5rem)", fontWeight: 300, lineHeight: 1.05, marginTop: "1.5rem" }}>
          30% of Cycle One profit<br /><em>goes back.</em>
        </h1>
        <p className="text-muted reveal d2" style={{ marginTop: "2rem", maxWidth: "30rem" }}>
          It goes to community work in Sri Lanka. We will show what it paid for, with receipts.
        </p>
      </section>

      <div className="container-clean"><Photo effect="drift" src="/images/community_trees.jpg" alt="Seedlings growing in nursery bags" width={5469} height={3646} sizes="(max-width:768px) 100vw, 80vw" /></div>

      {/* To swap the PDF: replace public/kief-community-initiative.pdf, then
          pdftoppm -jpeg -scale-to-x 1600 -scale-to-y -1 <pdf> public/pdf-preview/community/p
          and set the page count below. */}
      <section className="container-clean section-padding">
        <p className="eyebrow reveal" style={{ marginBottom: "1.5rem", textAlign: "center" }}>Read more</p>
        <h2 className="font-serif reveal d1" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, textAlign: "center", marginBottom: "2.5rem" }}>Our community initiative.</h2>
        <PdfPreview title="Kief Community Initiative" file="/kief-community-initiative.pdf" dir="/pdf-preview/community" pages={11} />
      </section>

      <section id="join" className="container-clean section-padding" style={{ textAlign: "center", scrollMarginTop: "4rem" }}>
        <div style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <p className="eyebrow reveal" style={{ marginBottom: "1.5rem" }}>Community Access</p>
          <h2 className="font-serif reveal d1" style={{ fontSize: "clamp(2.1rem,4vw,3.25rem)", fontWeight: 300, lineHeight: 1.15, marginBottom: "1rem" }}>
            Join the Kief Community.
          </h2>
          <p className="text-muted reveal d2" style={{ fontSize: "clamp(1rem,1.3vw,1.125rem)", lineHeight: 1.9, marginBottom: "2.5rem" }}>
            First to hear about new releases, and where the money went.
          </p>
          <div className="reveal d3"><JoinForm source="Community page" /></div>
        </div>
      </section>

    </div>
  );
}
