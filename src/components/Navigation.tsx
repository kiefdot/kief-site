"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// All nav CSS lives in globals.css — no <style> tag (hydration fix)

const groups = [
  { name: "Shop", head: "Worn slowly.", links: [
    ["Shirts", "Himal, Terra, Fog", "/store"],
    ["Ready to ship", "Made and waiting", "/store#ready"],
    ["Women", "Coming soon", "/women"],
    ["Shipping", "Where we send", "/shipping"],
  ] },
  { name: "Collections", head: "Cycle by cycle.", links: [
    ["Cycle One", "Fifteen shirts", "/store"],
    ["Cycle Two", "Coming soon", "/collections"],
    ["All collections", "Cycle by cycle", "/collections"],
  ] },
  { name: "Our Kief", head: "From the leaf.", links: [
    ["What is Kief", "Our story", "/what-is-kief"],
    ["Our promise", "What we hold to", "/our-promise"],
    ["Our makers", "The people", "/our-makers"],
    ["Process", "Fibre to shirt", "/process"],
    ["Hemp", "The plant", "/hemp"],
    ["Material library", "Hemp and linen", "/materials"],
    ["Care", "Keeping it well", "/care"],
    ["Earth", "A lighter step", "/earth"],
    ["Community", "The 30%", "/community"],
  ] },
  { name: "Journal", head: "Notes from the loom.", links: [
    ["All posts", "Read", "/journal"],
    ["What is hemp", "The plant", "/journal/what-is-hemp"],
    ["The tailor", "The hands", "/journal/the-tailor"],
    ["Letters", "By email", "/community#join"],
  ] },
];
const soon = [["Linen", "/linen"], ["Accessories", "/accessories"], ["Home", "/home-living"]];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Shop");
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
        if (Math.abs(y - last) > 40) setOpen(false);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const close = () => setOpen(false);
  const show = (name: string) => { setTab(name); setOpen(true); };
  const tabs = groups.map(({ name }) => (
    <button
      key={name}
      className={open && tab === name ? "on" : ""}
      aria-expanded={open && tab === name}
      aria-controls="kief-drop"
      onPointerEnter={(e) => e.pointerType === "mouse" && show(name)}
      // On touch screens a second tap closes; with a mouse the hover already opened it.
      onClick={() => (open && tab === name && !window.matchMedia("(hover: hover)").matches ? close() : show(name))}
    >
      {name}
    </button>
  ));
  const corner = (
    <div className="kief-soon">
      <span>Coming soon</span>
      {soon.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
    </div>
  );

  return (
    <div onPointerLeave={(e) => e.pointerType === "mouse" && close()}>
      <nav aria-label="Main" className={`kief-nav ${open ? "open" : scrolled ? "solid" : "transparent"} ${hidden && !open ? "tucked" : ""}`}>
        <div className="kief-nav-inner">
          <Link href="/" aria-label="Kief Home" className="kief-nav-logo" onClick={close}>
            <Image src="/images/logo-v2.png" alt="Kief" width={1500} height={577} sizes="118px" priority />
          </Link>
          <div className="kief-tabs">{tabs}</div>
          {corner}
          <button className="kief-menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="kief-drop">
            {open ? "Close" : "Explore"}
          </button>
        </div>
      </nav>

      <div id="kief-drop" className={`kief-drop ${open ? "open" : ""}`}>
        <div className="kief-tabs kief-tabs-in">{tabs}</div>
        {groups.map((g) => (
          <div key={g.name} className={`kief-contents ${g.links.length > 5 ? "wide" : ""}`} hidden={g.name !== tab}>
            <div>
              <p className="eyebrow">{g.name}</p>
              <p className="head">{g.head}</p>
            </div>
            <ol>
              {g.links.map(([label, note, href], i) => (
                <li key={label}>
                  <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}>
                    <i>{String(i + 1).padStart(2, "0")}</i><b>{label}</b><small>{note}</small>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
        {corner}
      </div>
    </div>
  );
}
