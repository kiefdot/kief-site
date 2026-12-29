"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import JoinForm from "./JoinForm";

type Props = { title: string; text: string; code: string };

// Shown once per visitor, after a short while or half way down a page.
export default function Popup({ title, text, code }: Props) {
  const [joined, setJoined] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/admin")) return;
    let shown = false;
    const open = () => {
      if (shown || localStorage.getItem("kief-popup")) return;
      shown = true;
      localStorage.setItem("kief-popup", "seen");
      ref.current?.showModal();
    };
    const t = setTimeout(open, 14000);
    const onScroll = () => { if (window.scrollY > (document.documentElement.scrollHeight - innerHeight) * 0.5) open(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, [path]);

  return (
    <dialog ref={ref} className="kief-popup" aria-labelledby="popup-title" onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div>
        <button className="close" onClick={() => ref.current?.close()}>Close</button>
        <h2 id="popup-title">{title}</h2>
        {joined ? (
          <><p>Your code</p><p className="code">{code}</p><p>Show it when you order.</p></>
        ) : (
          <><p>{text}</p><JoinForm source="Pop-up" onDone={() => setJoined(true)} /></>
        )}
      </div>
    </dialog>
  );
}
