"use client";

import { useEffect, useRef, useState } from "react";
import { beats } from "@/lib/content";

export default function Anatomy() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [sec, setSec] = useState(0);

  // The playhead moves from 0:00 to 1:00 as the timeline crosses the viewport.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (vh * 0.6), 0), 1);
      setSec(p * 60);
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

  const found = beats.findIndex((b) => sec >= b.from && sec < b.to);
  const current = found === -1 ? beats.length - 1 : found;

  return (
    <section className="band" id="structure">
      <div className="wrap">
        <header className="band-head">
          <h2>How we spend sixty seconds</h2>
          <p>Every reel we make follows the same four-part structure. Scroll to play it through.</p>
        </header>

        <div className="tl" ref={trackRef}>
          <div className="tl-track">
            {beats.map((b, i) => (
              <div
                key={b.label}
                className={`tl-seg ${i === current ? "is-now" : ""} ${sec >= b.to ? "is-past" : ""}`}
                style={{ flexGrow: b.to - b.from }}
              >
                <span>{b.label}</span>
              </div>
            ))}
            <div className="tl-head" style={{ left: `${(sec / 60) * 100}%` }} aria-hidden="true">
              <span>0:{String(Math.floor(sec)).padStart(2, "0")}</span>
            </div>
          </div>
          <div className="tl-scale" aria-hidden="true">
            <span>0:00</span><span>0:15</span><span>0:30</span><span>0:45</span><span>1:00</span>
          </div>
        </div>

        <ol className="beats">
          {beats.map((b, i) => (
            <li key={b.label} className={i === current ? "is-now" : ""}>
              <h3>{b.label} <small>{b.from}–{b.to}s</small></h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
