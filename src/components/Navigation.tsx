"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// All nav CSS lives in globals.css — no <style> tag (hydration fix)

const links = [
  { label: "What is Kief", href: "/what-is-kief", photo: "/images/making/tailor.jpg" },
  { label: "Hemp",         href: "/hemp", photo: "/images/hemp-wide.jpg" },
  { label: "Store",        href: "/store", photo: "/images/making/table.jpg" },
  { label: "Community",    href: "/community", photo: "/images/making/roll.jpg" },
  { label: "Process",      href: "/process", photo: "/images/processimg-1.jpg" },
  { label: "Journal",      href: "/journal", photo: "/images/making/flow.jpg" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const [shown, setShown] = useState(links[0].href);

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
    <li key={href} onMouseEnter={() => setShown(href)} onFocus={() => setShown(href)}>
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
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <div id="kief-menu" className={`kief-mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <ul>{links.map(item)}</ul>
        {/* photo of whichever name is pointed at; only loaded once the menu is opened */}
        <div className="kief-menu-photo" aria-hidden="true">
          {open && links.map((l) => (
            <Image key={l.href} src={l.photo} alt="" fill sizes="50vw" loading="eager" className={shown === l.href ? "on" : ""} />
          ))}
        </div>
        <p className="kief-mobile-footer">From the Leaf, For the Life.</p>
      </div>
    </>
  );
}
