"use client";

import { useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";

// A turnable book made from page pictures of a PDF. All CSS is in globals.css (.flip).
export default function FlipBook({ title, file, dir, pages }: { title: string; file: string; dir: string; pages: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const book = useRef<PageFlip | null>(null);
  const sound = useRef(true);
  const [page, setPage] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [muted, setMuted] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const [full, setFull] = useState(false);
  const src = (n: number) => `${dir}/p-${String(n).padStart(2, "0")}.jpg`;

  useEffect(() => {
    let gone = false;
    let audio: AudioContext | undefined;
    setCanFull(!!document.fullscreenEnabled);

    // A short paper rustle, made in the browser so there is no sound file to load.
    const rustle = () => {
      if (!sound.current || !navigator.userActivation?.hasBeenActive) return;
      audio ??= new AudioContext();
      const len = Math.floor(audio.sampleRate * 0.45);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / len) ** 2 * (Math.random() > 0.3 ? 1 : 0.3);
      const node = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      node.buffer = buf;
      filter.type = "bandpass";
      filter.frequency.value = 2600;
      filter.Q.value = 0.6;
      gain.gain.value = 0.12;
      node.connect(filter).connect(gain).connect(audio.destination);
      node.start();
    };

    const build = async () => {
      const { PageFlip } = await import("page-flip");
      if (gone || !host.current) return;
      // page-flip moves and removes its own nodes, so React must not own them.
      const root = document.createElement("div");
      host.current.appendChild(root);
      const sheets = Array.from({ length: pages }, (_, i) => {
        const el = document.createElement("div");
        el.className = "flip-page";
        if (i === 0) el.dataset.density = "hard";
        const img = document.createElement("img");
        img.src = src(i + 1);
        img.alt = `${title}, page ${i + 1} of ${pages}`;
        img.draggable = false;
        el.appendChild(img);
        root.appendChild(el);
        return el;
      });
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pf = new PageFlip(root, {
        width: 800, height: 447, size: "stretch" as never,
        minWidth: 330, maxWidth: 1400, minHeight: 184, maxHeight: 782,
        showCover: true, usePortrait: true, mobileScrollSupport: true,
        drawShadow: true, maxShadowOpacity: 0.55, flippingTime: still ? 1 : 1000,
      });
      pf.loadFromHTML(sheets);
      pf.on("flip", (e) => setPage(Number(e.data)));
      pf.on("changeState", (e) => { if (e.data === "flipping") rustle(); });
      pf.on("changeOrientation", (e) => setPortrait(e.data === "portrait"));
      setPortrait(pf.getOrientation() === "portrait");
      book.current = pf;
    };

    // Only fetch the pages once the reader is nearly there.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); build(); } }, { rootMargin: "600px" });
    io.observe(wrap.current!);

    // page-flip only re-measures on window resize, which full screen does not always fire.
    const ro = new ResizeObserver(() => book.current?.update());
    ro.observe(host.current!);

    return () => {
      gone = true;
      ro.disconnect();
      io.disconnect();
      book.current?.destroy();
      book.current = null;
      audio?.close();
    };
  }, [dir, pages, title]);

  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const next = () => book.current?.flipNext();
  const prev = () => book.current?.flipPrev();
  const last = portrait ? page >= pages - 1 : page >= pages - 2;
  const spread = !portrait && page > 0 && page < pages - 1;
  // A closed cover sits on one half of the open book, so slide it to the middle.
  const shift = portrait ? "" : page === 0 ? "at-front" : page >= pages - 1 && pages % 2 === 0 ? "at-back" : "open";

  return (
    <div
      ref={wrap}
      className="flip"
      role="group"
      aria-label={`${title}, a book you can turn`}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); }}
    >
      <div className={`flip-stage ${shift}`}><div ref={host} className="flip-host" /></div>
      <div className="flip-bar">
        <button onClick={prev} disabled={page === 0} aria-label="Previous page">←</button>
        <span aria-live="polite">{spread ? `${page + 1}-${page + 2}` : page + 1} / {pages}</span>
        <button onClick={next} disabled={last} aria-label="Next page">→</button>
      </div>
      <p className="flip-hint">Drag a corner, tap a page or use the arrows.</p>
      <div className="flip-tools">
        <button onClick={() => { sound.current = muted; setMuted(!muted); }} aria-pressed={!muted}>{muted ? "Sound off" : "Sound on"}</button>
        {canFull && <button onClick={() => (document.fullscreenElement ? document.exitFullscreen() : wrap.current?.requestFullscreen())}>{full ? "Exit full screen" : "Full screen"}</button>}
        <a href={file} download>Download PDF</a>
      </div>
    </div>
  );
}
