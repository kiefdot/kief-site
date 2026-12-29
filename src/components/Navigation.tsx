"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// All nav CSS lives in globals.css — no <style> tag (hydration fix)

const links = [
  { label: "What is Kief", href: "/what-is-kief" },
  { label: "Hemp",         href: "/hemp" },
  { label: "Store",        href: "/store" },
  { label: "Community",    href: "/community" },
  { label: "Process",      href: "/process" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      // Tuck the bar away while reading down, bring it back on the way up.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const item = ({ label, href }: (typeof links)[number]) => (
    <li key={href}>
      <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
        {label}
      </Link>
    </li>
  );

  return (
    <>
      <nav aria-label="Main" className={`kief-nav ${scrolled || open ? "solid" : "transparent"} ${hidden && !open ? "tucked" : ""} ${pathname === "/" && !scrolled && !open ? "at-hero" : ""}`}>
        <div className="kief-nav-inner">
          <ul className="kief-nav-links left">{links.slice(0, 3).map(item)}</ul>

          <Link href="/" aria-label="Kief Home" className="kief-nav-logo" onClick={() => setOpen(false)}>
            <Image src="/images/logo-v2.png" alt="Kief" width={1500} height={577} sizes="96px" priority />
          </Link>

          <ul className="kief-nav-links right">{links.slice(3).map(item)}</ul>

          <button
            className="kief-menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="kief-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <div id="kief-menu" className={`kief-mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <ul>{links.map(item)}</ul>
        <p className="kief-mobile-footer">From the Leaf, For the Life.</p>
      </div>
    </>
  );
}
