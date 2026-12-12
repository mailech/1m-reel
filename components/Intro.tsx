"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

// Timeline (ms): bolt strikes + flash, LET / HOOT slide out of the bolt,
// then the logo flies into its place in the header and the curtain fades.
const FLY_AT = 1500;
const DONE_AT = 2350;

export default function Intro() {
  const [phase, setPhase] = useState<"run" | "fly" | "done">("run");
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    document.documentElement.classList.add("intro-lock");
    window.scrollTo(0, 0);

    const fly = setTimeout(() => {
      const from = logoRef.current?.getBoundingClientRect();
      const to = document.querySelector(".nav .logo")?.getBoundingClientRect();
      if (from && to && logoRef.current) {
        const s = to.height / from.height;
        logoRef.current.style.transform =
          `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${s})`;
      }
      setPhase("fly");
    }, FLY_AT);

    const done = setTimeout(() => {
      setPhase("done");
      document.documentElement.classList.remove("intro-lock");
    }, DONE_AT);

    return () => {
      clearTimeout(fly);
      clearTimeout(done);
      document.documentElement.classList.remove("intro-lock");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`intro ${phase === "fly" ? "is-flying" : ""}`} aria-hidden="true">
      <div className="intro-flash" />
      <div className="intro-logo" ref={logoRef}>
        <Logo />
      </div>
    </div>
  );
}
