"use client";

import { useRef } from "react";
import ReelFrame from "./ReelFrame";
import { wall } from "@/lib/content";

function WallColumn({ items, dir }: { items: { img: string; hook: string }[]; dir: "up" | "down" }) {
  // The list is rendered twice so the vertical scroll loops seamlessly.
  const loop = [...items, ...items];
  return (
    <div className={`wall-col wall-${dir}`} aria-hidden="true">
      <div className="wall-track">
        {loop.map((r, i) => (
          <div className="wall-card" key={i}>
            <img src={r.img} alt="" loading={i < items.length ? "eager" : "lazy"} draggable={false} />
            <span>{r.hook}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Soft red light that follows the cursor.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={onMove}>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>One-minute reels, made to be watched to the&nbsp;end.</h1>
          <p className="hero-sub">
            We write, film and edit short vertical videos for brands. You get a finished reel in
            seven days, ready for Instagram, TikTok and YouTube Shorts.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a 15-minute call</a>
            <a href="#work" className="link-light">See our reels</a>
          </div>
          <ul className="hero-facts">
            <li>Seven-day delivery</li>
            <li>Licensed music</li>
            <li>Two rounds of changes</li>
          </ul>
        </div>

        <div className="wall">
          <WallColumn items={wall.left} dir="up" />
          <ReelFrame />
          <WallColumn items={wall.right} dir="down" />
        </div>
      </div>
    </section>
  );
}
