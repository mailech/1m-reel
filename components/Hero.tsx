"use client";

import { useRef } from "react";
import ReelFrame from "./ReelFrame";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Soft light that follows the cursor across the blue backdrop.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={onMove} data-nav-dark>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>One-minute reels, made to be watched to the&nbsp;end.</h1>
          <p className="hero-sub">
            We write, film and edit short vertical videos for brands. You get a finished reel in
            seven days, ready for Instagram, TikTok and YouTube Shorts.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-light">Book a 15-minute call</a>
            <a href="#work" className="link-light">See our reels</a>
          </div>
        </div>
        <ReelFrame />
      </div>
    </section>
  );
}
