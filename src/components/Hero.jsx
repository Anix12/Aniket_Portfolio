import { useEffect, useState } from "react";
import { profile, events } from "../data";

// A lead's first minutes in LeadsZone, written out line by line - the kind of system I build.
export function Hero() {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(reduce ? events.length : 0);

  useEffect(() => {
    if (reduce) return;
    if (shown >= events.length) {
      const t = setTimeout(() => setShown(0), 4000); // pause, then replay
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : 900);
    return () => clearTimeout(t);
  }, [shown, reduce]);

  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-hello">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role} at LeadsZone</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">See my work</a>
            <a className="btn btn-line" href={profile.resume} target="_blank" rel="noopener noreferrer">Download resume</a>
          </div>
          <p className="hero-meta">{profile.location} · open to full-time roles</p>
        </div>

        <figure className="stream" aria-label="Example: a new lead's first minutes in the LeadsZone CRM">
          <figcaption>A new lead's first minutes in LeadsZone</figcaption>
          <ol className="stream-list">
            {events.map(([t, name, detail], i) => (
              <li key={name + t} className={i < shown ? "on" : ""} aria-hidden={i >= shown}>
                <span className="s-time">{t}</span>
                <span className={"s-name s-" + name.split(".")[0]}>{name}</span>
                <span className="s-detail">{detail}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </header>
  );
}
