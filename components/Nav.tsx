"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#structure", label: "How it works" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const NAV_MID = 34; // vertical middle of the 68px header

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // The header stays transparent; its text flips to white over the blue and dark sections.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const fold = window.scrollY > 80;
      setCollapsed(fold);
      // On desktop, back at the top the full links show again, so the menu state resets.
      if (!fold && window.matchMedia("(min-width: 821px)").matches) setOpen(false);
      const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= NAV_MID && r.bottom >= NAV_MID;
      });
      setOnDark(dark);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClickAway = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClickAway);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClickAway);
    };
  }, []);

  const cls = [
    "nav",
    onDark ? "nav-dark" : "nav-light",
    scrolled ? "is-scrolled" : "",
    collapsed ? "is-collapsed" : "",
    open ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls} ref={headerRef}>
      <div className="nav-inner">
        <a href="#top" className="wordmark">sixty</a>
        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn btn-nav" onClick={() => setOpen(false)}>Book a call</a>
        </nav>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
