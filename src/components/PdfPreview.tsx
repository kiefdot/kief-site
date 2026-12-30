"use client";

import Image from "next/image";
import { useState } from "react";

// Page pictures are made from the PDF itself: see the note where this is used.
export default function PdfPreview({ title, file, dir, pages }: { title: string; file: string; dir: string; pages: number }) {
  const [page, setPage] = useState(1);
  const src = (n: number) => `${dir}/p-${String(n).padStart(2, "0")}.jpg`;
  const go = (n: number) => setPage(((n - 1 + pages) % pages) + 1);
  const size = { width: 1600, height: 893 };

  return (
    <div
      className="pdf"
      role="group"
      aria-label={`${title} preview`}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(page + 1); if (e.key === "ArrowLeft") go(page - 1); }}
    >
      <button className="pdf-page" onClick={() => go(page + 1)} aria-label="Next page">
        <Image src={src(page)} alt={`${title}, page ${page} of ${pages}`} {...size} sizes="(max-width:768px) 100vw, 64rem" />
      </button>
      <div className="pdf-bar">
        <button onClick={() => go(page - 1)} aria-label="Previous page">←</button>
        <span aria-live="polite">{page} / {pages}</span>
        <button onClick={() => go(page + 1)} aria-label="Next page">→</button>
      </div>
      <div className="pdf-strip">
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} className={n === page ? "on" : ""} onClick={() => setPage(n)} aria-label={`Page ${n}`}>
            <Image src={src(n)} alt="" {...size} sizes="120px" />
          </button>
        ))}
      </div>
      <div className="pdf-actions">
        <a className="kief-btn" href={file} download>Download PDF</a>
        <a className="kief-link" href={file} target="_blank" rel="noopener noreferrer">Open full document <span className="arrow">→</span></a>
      </div>
    </div>
  );
}
