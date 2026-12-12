import { reels } from "@/lib/content";

export default function Work() {
  return (
    <section className="band band-tight" id="work">
      <div className="wrap">
        <header className="band-head">
          <h2>Recent reels</h2>
          <p>Each one opens with the line shown here. That first line is the part we spend the most time on.</p>
        </header>

        <ul className="strip">
          {reels.map((r) => (
            <li key={r.hook}>
              <div className="thumb">
                <img src={r.img} alt="" loading="lazy" />
                <p className="thumb-cap">{r.hook}</p>
                <span className="thumb-dur">{r.dur}</span>
              </div>
              <p className="thumb-meta">{r.client}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
