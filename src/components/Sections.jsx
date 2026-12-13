import { useState } from "react";
import { profile, about, stats, experience, companyProjects, projects, skills, education } from "../data";

function Section({ id, title, kicker, children, tone = "" }) {
  return (
    <section id={id} className={"section " + tone}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">{title}</h2>
          {kicker && <p className="section-kicker">{kicker}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

// Cards lean toward the pointer a little (desktop only, off for reduced motion)
const tilt = (e) => {
  const el = e.currentTarget;
  if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
  el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
};
const untilt = (e) => { e.currentTarget.style.transform = ""; };

function Tags({ list }) {
  return <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function About() {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <Section id="about" title="About me">
      <div className="about">
        <div className="about-photo">
          {photoOk ? (
            <img src={profile.photo} alt="Aniket Adhav" width="320" height="400" loading="lazy" onError={() => setPhotoOk(false)} />
          ) : (
            <span className="about-initials" aria-hidden="true">AA</span>
          )}
        </div>
        <div className="about-text">
          {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <dl className="stats">
            {stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((e) => (
        <article key={e.company} className="job">
          <div className="job-top">
            <div>
              <h3>{e.role}</h3>
              <p className="job-co">{e.company}</p>
            </div>
            <p className="job-when">{e.period}<span>{e.place}</span></p>
          </div>
          <dl className="impact">
            {e.impact.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
          </dl>
          <ul className="job-points">
            {e.points.map((p) => <li key={p.slice(0, 24)}>{p}</li>)}
          </ul>
          <Tags list={e.stack} />
        </article>
      ))}
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" title="Selected work" kicker="Two products I built at work, and the projects I built on my own.">
      {companyProjects.map((featured, idx) => (
      <article key={featured.name} className={"featured" + (idx % 2 ? " featured-alt" : "")} onMouseMove={tilt} onMouseLeave={untilt}>
        <div className="featured-head">
          <p className="featured-kind">Company project · {experience[0].period}</p>
          <h3>{featured.name}</h3>
          <p className="featured-summary">{featured.summary}</p>
          <dl className="impact impact-dark">
            {featured.impact.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
          </dl>
          <Tags list={featured.stack} />
          <div className="links">
            {featured.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{l}</a>)}
          </div>
        </div>
        <ul className="features">
          {featured.features.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ul>
      </article>
      ))}

      <div className="projects">
        {projects.map((p) => (
          <article key={p.name} className="project" onMouseMove={tilt} onMouseLeave={untilt}>
            <div className="project-img"><img src={p.image} alt={"Screenshot of " + p.name} width="900" height="560" loading="lazy" decoding="async" /></div>
            <div className="project-body">
              <p className="project-when">{p.when}</p>
              <h3>{p.name}</h3>
              {p.impact && <p className="project-impact">{p.impact}</p>}
              <p>{p.text}</p>
              <Tags list={p.stack} />
              <div className="links">
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
                <a href={p.code} target="_blank" rel="noopener noreferrer">Source code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" tone="tone-ink">
      <div className="bento">
        {skills.map(([group, list], i) => (
          <div key={group} className={"bento-cell b" + i}>
            <h3>{group}</h3>
            <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3 className="sub-title">Education</h3>
      <ol className="edu">
        {education.map((e) => (
          <li key={e.title}><span className="edu-when">{e.when}</span><div><strong>{e.title}</strong><span>{e.place}</span></div></li>
        ))}
      </ol>
    </Section>
  );
}
