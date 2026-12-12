"use client";

import { useEffect, useState } from "react";

// Example opening lines; {b} is replaced with the brand from the visitor's email domain.
const hooks = [
  { img: "/media/camera.jpg", line: "Nobody films {b} like this", hi: 2 },
  { img: "/media/latte.jpg", line: "I tried {b} for seven days", hi: 1 },
  { img: "/media/creator.jpg", line: "Three things {b} customers always ask", hi: 0 },
];

const GENERIC = ["gmail", "yahoo", "outlook", "hotmail", "icloud", "proton", "live", "aol"];

function brandFrom(email: string) {
  const domain = email.split("@")[1]?.split(".")[0]?.trim() ?? "";
  if (domain.length < 2 || GENERIC.includes(domain.toLowerCase())) return "your brand";
  return domain.charAt(0).toUpperCase() + domain.slice(1);
}

export default function Cta() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [active, setActive] = useState(1);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % hooks.length), 3200);
    return () => clearInterval(id);
  }, [hover]);

  const brand = brandFrom(email);

  return (
    <section className="cta" id="contact" data-nav-dark>
      <div className="wrap cta-inner">
        <div>
          <h2>Tell us what you sell. We&apos;ll send back three opening lines.</h2>
          <form
            className="cta-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label htmlFor="email">Work email</label>
            <div className="cta-row">
              <input
                type="email"
                id="email"
                placeholder="you@company.com"
                required
                disabled={sent}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-light" disabled={sent}>
                {sent ? "Sent" : "Send me ideas"}
              </button>
            </div>
            <p className="cta-note" aria-live="polite">
              {sent
                ? "Sent. Expect three opening lines in your inbox within one working day."
                : "Free, and no call needed. We reply within one working day."}
            </p>
          </form>
        </div>

        <figure
          className="hooks"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <div className="hooks-stack">
            {hooks.map((h, i) => {
              const words = h.line.replace("{b}", brand).split(" ");
              return (
                <button
                  key={h.img}
                  type="button"
                  className={`hook hook-${i} ${i === active ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={i === active}
                  aria-label={`Opening line ${i + 1}: ${words.join(" ")}`}
                >
                  <img src={h.img} alt="" draggable={false} />
                  <span className="hook-cap">
                    {words.map((w, wi) => (
                      <span key={wi}>
                        <span className={wi === h.hi ? "hl" : ""}>{w}</span>{" "}
                      </span>
                    ))}
                  </span>
                  <span className="hook-bar"><i /></span>
                </button>
              );
            })}
          </div>
          <figcaption>
            Opening line {active + 1} of 3{brand !== "your brand" && <> for <b>{brand}</b></>}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
