"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroScript, backReels } from "@/lib/content";

// 60 reel-seconds play back in 16 real seconds.
const LOOP_MS = 16000;
const N = heroScript.length;
const TAP_GAP = 280; // ms between taps that counts as a double-tap
const HOLD_MS = 320; // press this long to pause

// Fixed waveform so server and client render the same bars.
const WAVE = Array.from({ length: 56 }, (_, i) =>
  Math.min(100, Math.round(28 + 26 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) + (i % 5) * 6))
);

type Heart = { id: number; x: number; y: number };

const segAt = (t: number) => {
  const i = heroScript.findIndex((s) => t >= s.from && t < s.to);
  return i < 0 ? N - 1 : i;
};

export default function ReelFrame() {
  const [pos, setPos] = useState({ seg: 0, word: -1 });
  const [sec, setSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [likes, setLikes] = useState(0);

  const tRef = useRef(0);
  const pausedRef = useRef(false);
  const tcRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tracksRef = useRef<HTMLDivElement>(null);

  // ---- clock ----
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pausedRef.current = true;
      setPaused(true);
    }
    let raf = 0;
    let prev = -1;
    let lastKey = "";
    let lastSec = -1;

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
      if (headRef.current) headRef.current.style.left = `${(t / 60) * 100}%`;
      if (whole !== lastSec) { lastSec = whole; setSec(whole); }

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

  // ---- tilt toward the cursor ----
  const onStageMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = stageRef.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * 14}deg`);
    el.style.setProperty("--rx", `${py * -10}deg`);
  };
  const onStageLeave = () => {
    stageRef.current?.style.setProperty("--ry", "0deg");
    stageRef.current?.style.setProperty("--rx", "0deg");
  };

  // ---- scrub the editor timeline ----
  const scrubbing = useRef(false);
  const scrubTo = (clientX: number) => {
    const r = tracksRef.current!.getBoundingClientRect();
    const p = Math.min(Math.max((clientX - r.left) / r.width, 0), 0.999);
    tRef.current = p * 60;
  };

  const shotState = (i: number) =>
    i === pos.seg ? "is-on" : i === (pos.seg - 1 + N) % N ? "is-past" : "is-next";

  return (
    <div className="stage" ref={stageRef} onPointerMove={onStageMove} onPointerLeave={onStageLeave}>
      <div className="stack">
        {backReels.map((src, i) => (
          <div key={src} className={`back-reel back-${i}`} aria-hidden="true">
            <img src={src} alt="" />
          </div>
        ))}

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

      <div className="editor">
        <div className="editor-top">
          <span>reel_final_v3.mp4</span>
          <span>0:{String(sec).padStart(2, "0")} / 1:00</span>
        </div>
        <div
          className="editor-tracks"
          ref={tracksRef}
          role="slider"
          tabIndex={0}
          aria-label="Reel timeline"
          aria-valuemin={0}
          aria-valuemax={60}
          aria-valuenow={sec}
          aria-valuetext={`0:${String(sec).padStart(2, "0")}`}
          onPointerDown={(e) => {
            scrubbing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrubTo(e.clientX);
          }}
          onPointerMove={(e) => { if (scrubbing.current) scrubTo(e.clientX); }}
          onPointerUp={() => { scrubbing.current = false; }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") tRef.current = Math.min(tRef.current + 3, 59.9);
            if (e.key === "ArrowLeft") tRef.current = Math.max(tRef.current - 3, 0);
          }}
        >
          <div className="trk trk-video">
            {heroScript.map((s, i) => (
              <i
                key={i}
                className={i === pos.seg ? "is-on" : ""}
                style={{ flexGrow: s.to - s.from, backgroundImage: `url(${s.img})` }}
              />
            ))}
          </div>
          <div className="trk trk-caps">
            {heroScript.map((s, i) => (
              <span key={i} style={{ flexGrow: s.to - s.from }}>
                <b>{s.words.map((_, wi) => <i key={wi} />)}</b>
              </span>
            ))}
          </div>
          <div className="trk trk-audio">
            {WAVE.map((h, i) => (
              <i
                key={i}
                className={i / WAVE.length < sec / 60 ? "is-played" : ""}
                style={{ height: `${h}%`, animationDelay: `${(i % 7) * -0.13}s` }}
              />
            ))}
          </div>
          <span className="editor-head" ref={headRef} />
        </div>
      </div>

      <ul className="hints" aria-hidden="true">
        <li><kbd>Tap</kbd> next shot</li>
        <li><kbd>Double-tap</kbd> like</li>
        <li><kbd>Hold</kbd> pause</li>
        <li><kbd>Drag</kbd> the timeline</li>
      </ul>
    </div>
  );
}
