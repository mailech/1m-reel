import { reels, instagram, instagramReels } from "@/lib/content";

/** Turns a reel or post link into Instagram's official embed URL. */
function toEmbed(url: string) {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  const kind = m[1] === "p" ? "p" : "reel";
  return `https://www.instagram.com/${kind}/${m[2]}/embed/`;
}

export default function Work() {
  const embeds = instagramReels.map(toEmbed).filter((u): u is string => Boolean(u));

  return (
    <section className="band band-tight" id="work">
      <div className="wrap">
        <header className="band-head work-head">
          <div>
            <h2>Recent reels</h2>
            <p>Straight from our Instagram. Every one opens with a line written before anything was filmed.</p>
          </div>
          <a className="ig-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.3" cy="6.7" r="1.1" className="dot" />
            </svg>
            @{instagram.handle}
          </a>
        </header>

        {embeds.length > 0 ? (
          <ul className="ig-rail">
            {embeds.map((src) => (
              <li key={src}>
                <iframe
                  src={src}
                  title="Instagram reel by LetShoot"
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; clipboard-write"
                  scrolling="no"
                />
              </li>
            ))}
          </ul>
        ) : (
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
        )}
      </div>
    </section>
  );
}
