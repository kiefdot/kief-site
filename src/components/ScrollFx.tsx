"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Gives every [data-fx] element a --p value (0 to 1) that follows the scroll.
// The effects themselves live in globals.css. Skipped for reduced motion.
export default function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-fx]")).map((el) => ({ el, p: -1 }));
    let raf = 0;

    const target = (el: HTMLElement) => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (el.dataset.fx === "page") return max > 0 ? clamp(window.scrollY / max) : 0;
      const r = el.getBoundingClientRect();
      if (el.dataset.fx === "hero") return clamp(-r.top / r.height);
      if (el.dataset.fx === "drift") return clamp((vh - r.top) / (vh + r.height));
      // finished at the very bottom, so short pages never stop halfway
      if (window.scrollY >= max - 2) return 1;
      return clamp((vh * 0.95 - r.top) / (vh * 0.5));
    };

    const tick = () => {
      raf = 0;
      let moving = false;
      const targets = items.map((it) => target(it.el));
      items.forEach((it, i) => {
        const next = it.p < 0 ? targets[i] : it.p + (targets[i] - it.p) * 0.16;
        it.p = Math.abs(targets[i] - next) < 0.001 ? targets[i] : next;
        if (it.p !== targets[i]) moving = true;
        it.el.style.setProperty("--p", it.p.toFixed(4));
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [pathname]);

  return <div className="page-thread" data-fx="page" aria-hidden="true" />;
}
