import { steps, plans, faqs } from "@/lib/content";

export function Process() {
  return (
    <section className="band" id="process">
      <div className="wrap">
        <header className="band-head">
          <h2>From first call to posted in a week</h2>
        </header>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="step-day">{s.time}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="band" id="pricing">
      <div className="wrap">
        <header className="band-head">
          <h2>Pricing</h2>
          <p>Every plan includes the script, editing, captions, licensed music and two rounds of changes.</p>
        </header>
        <div className="plans">
          {plans.map((p) => (
            <div key={p.name} className={`plan ${p.featured ? "plan-featured" : ""}`}>
              <h3>{p.name}</h3>
              <p className="plan-price">{p.price}</p>
              <p className="plan-unit">{p.unit}</p>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <a href="#contact" className={`btn ${p.featured ? "btn-light" : "btn-outline"}`}>
                Book {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="band" id="faq">
      <div className="wrap faq">
        <h2>Questions</h2>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
