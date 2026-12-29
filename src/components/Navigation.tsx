"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// All nav CSS lives in globals.css — no <style> tag (hydration fix)

const links = [
  { label: "Shop",         href: "/store" },
  { label: "Collections",  href: "/collections" },
  { label: "What is Kief", href: "/what-is-kief" },
  { label: "Our Makers",   href: "/our-makers" },
  { label: "Journal",      href: "/journal" },
];
const more = [
  ["Our Promise", "/our-promise"], ["Material Library", "/materials"], ["Hemp", "/hemp"], ["Process", "/process"],
  ["Care", "/care"], ["Earth", "/earth"], ["Community", "/community"], ["Shipping", "/shipping"],
];
const soon = [["Women", "/women"], ["Linen", "/linen"], ["Accessories", "/accessories"], ["Home & Living", "/home-living"]];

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

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <nav aria-label="Main" className={`kief-nav ${scrolled || open ? "solid" : "transparent"} ${hidden && !open ? "tucked" : ""}`}>
        <div className="kief-nav-inner">
          <Link href="/" aria-label="Kief Home" className="kief-nav-logo" onClick={() => setOpen(false)}>
            <Image src="/images/logo-v2.png" alt="Kief" width={1500} height={577} sizes="96px" priority />
          </Link>

          <button
            className="kief-menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="kief-menu"
          >
            {open ? "Close" : "Explore"}
          </button>
        </div>
      </nav>

      <div id="kief-menu" className={`kief-mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <ul>{links.map(item)}</ul>
        <div className="menu-more">{more.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}</div>
        <div className="menu-foot">
          <p className="kief-mobile-footer">From the Leaf, For the Life.</p>
          <div className="menu-soon"><span>Coming soon</span>{soon.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}</div>
        </div>
      </div>
    </>
  );
}
