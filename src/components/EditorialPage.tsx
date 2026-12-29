"use client";

import Link from "next/link";
import useReveal from "@/components/useReveal";
import Photo from "@/components/Photo";

export type Editorial = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  photo?: { src: string; alt: string; width: number; height: number };
  sections?: { title: string; text: string }[];
  note?: string;
  cta?: { label: string; href: string };
};

export default function EditorialPage({ eyebrow, title, accent, intro, photo, sections, note, cta }: Editorial) {
  useReveal();
  return (
    <div>
      <header className="container-clean editorial-head">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="reveal d1">{title}<br /><em>{accent}</em></h1>
        <p className="editorial-intro reveal d2">{intro}</p>
      </header>
      {photo && <div className="container-clean editorial-photo"><Photo effect="settle" {...photo} sizes="(max-width:768px) 100vw, 60rem" /></div>}
      {sections && (
        <div className="container-clean editorial-list">
          {sections.map((s, i) => (
            <section key={s.title} className="reveal">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      )}
      <div className="container-clean editorial-end">
        {note && <p className="text-muted">{note}</p>}
        {cta && <Link href={cta.href} className="kief-btn">{cta.label}</Link>}
      </div>
    </div>
  );
}
