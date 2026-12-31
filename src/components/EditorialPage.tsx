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
  sections?: { title: string; text: string; tip?: string }[];
  symbols?: { icon: "wash" | "bleach" | "dryer" | "shade" | "iron"; label: string }[];
  quote?: string;
  troubles?: { title: string; items: { q: string; a: string }[] };
  note?: string;
  cta?: { label: string; href: string };
};

const ICONS = {
  wash: <><path d="M6 14l5 24h26l5-24" /><path d="M6 19q4.5 4 9 0t9 0 9 0 9 0" /><text x="24" y="33">30</text></>,
  bleach: <><path d="M24 8l18 32H6z" /><path d="M10 10l28 32M38 10L10 42" /></>,
  dryer: <><rect x="9" y="9" width="30" height="30" /><circle cx="24" cy="24" r="11" /><path d="M9 9l30 30M39 9L9 39" /></>,
  shade: <><rect x="9" y="9" width="30" height="30" /><path d="M9 21L21 9M9 29L29 9" /></>,
  iron: <><path d="M8 34h34l-3-16H21q-11 2-13 16z" /><circle cx="21" cy="27" r="1.6" /><circle cx="28" cy="27" r="1.6" /></>,
};

export default function EditorialPage({ eyebrow, title, accent, intro, photo, sections, symbols, quote, troubles, note, cta }: Editorial) {
  useReveal();
  return (
    <div>
      <header className="container-clean editorial-head">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="reveal d1">{title}<br /><em>{accent}</em></h1>
        <p className="editorial-intro reveal d2">{intro}</p>
      </header>
      {photo && <div className="container-clean editorial-photo"><Photo effect="settle" {...photo} sizes="(max-width:768px) 100vw, 60rem" /></div>}
      {symbols && (
        <ul className="container-clean care-symbols reveal">
          {symbols.map((x) => (
            <li key={x.icon}>
              <svg viewBox="0 0 48 48" aria-hidden="true">{ICONS[x.icon]}</svg>
              {x.label}
            </li>
          ))}
        </ul>
      )}
      {sections && (
        <div className="container-clean editorial-list">
          {sections.map((s, i) => (
            <section key={s.title} className="reveal">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.title}</h2>
              <div>
                {s.text.split("\n\n").map((t) => <p key={t}>{t}</p>)}
                {s.tip && <p className="editorial-tip">{s.tip}</p>}
              </div>
            </section>
          ))}
        </div>
      )}
      {quote && <p className="container-clean editorial-quote reveal">{quote}</p>}
      {troubles && (
        <div className="container-clean editorial-troubles reveal">
          <h2>{troubles.title}</h2>
          {troubles.items.map((t) => (
            <details key={t.q}>
              <summary>{t.q}</summary>
              <p>{t.a}</p>
            </details>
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
