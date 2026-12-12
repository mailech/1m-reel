"use client";

import { useEffect, useRef, useState } from "react";
import { beats } from "@/lib/content";

const N = beats.length;

/**
 * A tall section with a pinned (sticky) stage. Scrolling through it plays the
 * 60-second timeline, giving each of the four parts an equal share of the scroll,
 * so the page only moves on after the last part.
 */
export default function Anatomy() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0–1 across the whole section

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const scrollable = r.height - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(Math.max(-r.top / scrollable, 0), 1) : 0);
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

  // Equal scroll per part; inside a part, time runs from its start to its end.
  const pos = Math.min(progress * N, N - 0.0001);
  const current = Math.floor(pos);
  const local = pos - current;
  const b = beats[current];
  const sec = b.from + (b.to - b.from) * local;

  // The example caption types itself out over the first 70% of each part's scroll.
  const exampleWords = b.example.split(" ");
  const shownWords = Math.max(1, Math.min(exampleWords.length, Math.ceil((local / 0.7) * exampleWords.length)));

  // Jump the page to the start of a part when its segment is clicked.
  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (scrollable * (i + 0.02)) / N, behavior: "smooth" });
  };

  return (
    <section className="anatomy" id="structure" ref={sectionRef}>
      <div className="anatomy-pin">
        <div className="wrap anatomy-inner">
          <header className="band-head">
            <h2>How we spend sixty seconds</h2>
            <p>Every reel we make follows the same four parts. Keep scrolling to play it through.</p>
          </header>

          <div className="tl">
            <div className="tl-track">
              {beats.map((bt, i) => (
                <button
                  type="button"
                  key={bt.label}
                  className={`tl-seg ${i === current ? "is-now" : ""} ${i < current ? "is-past" : ""}`}
                  style={{ flexGrow: bt.to - bt.from }}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${bt.label}, ${bt.from} to ${bt.to} seconds`}
                >
                  <span>{bt.label}</span>
                </button>
              ))}
              <div className="tl-head" style={{ left: `${(sec / 60) * 100}%` }} aria-hidden="true">
                <span>0:{String(Math.floor(sec)).padStart(2, "0")}</span>
              </div>
            </div>
            <div className="tl-scale" aria-hidden="true">
              <span>0:00</span><span>0:15</span><span>0:30</span><span>0:45</span><span>1:00</span>
            </div>
          </div>

          <div className="beat" aria-live="polite">
            <div className="beat-copy" key={`c${current}`}>
              <p className="beat-count">Part {current + 1} of {N} <span>{b.from}–{b.to}s</span></p>
              <h3>{b.label}</h3>
              <p className="beat-text">{b.text}</p>
              <div className="beat-dots" aria-hidden="true">
                {beats.map((_, i) => (
                  <i key={i} className={i < current ? "is-past" : i === current ? "is-now" : ""}>
                    {i === current && <b style={{ transform: `scaleX(${local})` }} />}
                  </i>
                ))}
              </div>
            </div>
            <div className="beat-side" key={`s${current}`}>
              <p className="beat-label">
                <span className="rec-dot" /> On screen at 0:{String(Math.floor(sec)).padStart(2, "0")}
              </p>
              <p className="beat-caption" aria-label={b.example}>
                {exampleWords.map((w, i) => (
                  <span key={i} aria-hidden="true">
                    <span className={i < shownWords - 1 ? "on" : i === shownWords - 1 ? "now" : ""}>{w}</span>{" "}
                  </span>
                ))}
              </p>
              <ul className="beat-moves">
                {b.moves.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className="beat-avoid"><b>Avoid</b> {b.avoid}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
