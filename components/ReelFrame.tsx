"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroScript } from "@/lib/content";

// 60 reel-seconds play back in 16 real seconds.
const LOOP_MS = 16000;
const N = heroScript.length;
const TAP_GAP = 280; // ms between taps that counts as a double-tap
const HOLD_MS = 320; // press this long to pause

type Heart = { id: number; x: number; y: number };

const segAt = (t: number) => {
  const i = heroScript.findIndex((s) => t >= s.from && t < s.to);
  return i < 0 ? N - 1 : i;
};

export default function ReelFrame() {
  const [pos, setPos] = useState({ seg: 0, word: -1 });
  const [paused, setPaused] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [likes, setLikes] = useState(0);

  const tRef = useRef(0);
  const pausedRef = useRef(false);
  const tcRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // ---- clock ----
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedRef.current = true;
      setPaused(true);
    }
    let raf = 0;
    let prev = -1;
    let lastKey = "";

    const tick = (now: number) => {
      const dt = prev < 0 ? 0 : Math.min(now - prev, 100);
      prev = now;
      if (!pausedRef.current) tRef.current = (tRef.current + (dt / LOOP_MS) * 60) % 60;
      const t = tRef.current;

      const seg = segAt(t);
      const s = heroScript[seg];
      const p = (t - s.from) / ((s.to - s.from) * 0.75);
      const word = Math.min(Math.floor(p * s.words.length), s.words.length - 1);

      const whole = Math.floor(t);
      if (tcRef.current) tcRef.current.textContent = `0:${String(whole).padStart(2, "0")}`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${t / 60})`;

      const key = `${seg}-${word}`;
      if (key !== lastKey) { lastKey = key; setPos({ seg, word }); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const setPause = (v: boolean) => { pausedRef.current = v; setPaused(v); };
  const nextShot = useCallback(() => {
    tRef.current = heroScript[(segAt(tRef.current) + 1) % N].from + 0.01;
  }, []);
  const addHeart = (x: number, y: number) => {
    const id = Date.now() + Math.random();
    setHearts((h) => [...h, { id, x, y }]);
    setLikes((n) => n + 1);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 900);
  };

  // ---- tap / double-tap / hold on the frame ----
  const gesture = useRef({ lastTap: 0, single: 0 as number | ReturnType<typeof setTimeout>, hold: 0 as number | ReturnType<typeof setTimeout>, held: false, wasPaused: false });

  const onPointerDown = () => {
    const g = gesture.current;
    g.held = false;
    g.wasPaused = pausedRef.current;
    g.hold = setTimeout(() => { g.held = true; setPause(true); }, HOLD_MS);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    clearTimeout(g.hold);
    if (g.held) { setPause(g.wasPaused); return; } // release after hold resumes

    const r = frameRef.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    const now = Date.now();
    if (now - g.lastTap < TAP_GAP) {
      clearTimeout(g.single);
      g.lastTap = 0;
      addHeart(x, y);
    } else {
      g.lastTap = now;
      g.single = setTimeout(nextShot, TAP_GAP);
    }
  };
  const onPointerLeave = () => {
    const g = gesture.current;
    clearTimeout(g.hold);
    if (g.held) { g.held = false; setPause(g.wasPaused); }
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); nextShot(); }
    else if (e.key === " ") { e.preventDefault(); setPause(!pausedRef.current); }
    else if (e.key.toLowerCase() === "l") addHeart(50, 40);
  };

  const shotState = (i: number) =>
    i === pos.seg ? "is-on" : i === (pos.seg - 1 + N) % N ? "is-past" : "is-next";

  return (
    <div className="stage">
      <div className="stack">
        <div
          className={`frame ${paused ? "is-paused" : ""}`}
          ref={frameRef}
          role="button"
          tabIndex={0}
          aria-label="Example reel. Tap to skip to the next shot, double-tap to like, hold to pause. Keyboard: Enter skips, Space pauses, L likes."
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerLeave}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={onKeyDown}
        >
          {heroScript.map((s, i) => (
            <div key={i} className={`frame-shot ${shotState(i)}`} style={{ "--tone": s.tone } as React.CSSProperties}>
              {s.video ? (
                <video src={s.video} poster={s.img} muted loop playsInline autoPlay />
              ) : (
                <img src={s.img} alt="" draggable={false} />
              )}
              <p className="frame-caption">
                {s.words.map((w, wi) => {
                  const state =
                    i !== pos.seg ? (i === (pos.seg - 1 + N) % N ? "said" : "later")
                    : wi < pos.word ? "said" : wi === pos.word ? "now" : "later";
                  return (
                    <span key={wi}>
                      <span className={state}>{w}</span>{" "}
                    </span>
                  );
                })}
              </p>
            </div>
          ))}

          <div className="frame-guides" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="frame-rec">
            <span className="rec-dot" /> <span ref={tcRef}>0:00</span>
          </div>
          <div className="frame-likes" aria-live="polite">
            <span className={`heart-icon ${likes ? "is-liked" : ""}`} key={likes} />
            {likes > 0 && <b>{likes}</b>}
          </div>
          {paused && <span className="frame-paused" aria-hidden="true" />}
          {hearts.map((h) => (
            <span key={h.id} className="frame-heart" style={{ left: `${h.x}%`, top: `${h.y}%` }} aria-hidden="true" />
          ))}
          <div className="frame-bar"><span ref={barRef} /></div>
        </div>
      </div>

    </div>
  );
}
