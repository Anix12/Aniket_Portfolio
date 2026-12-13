import { useState } from "react";
import { profile, about, experience, featured, projects, skills, education } from "../data";

function Section({ id, title, children }) {
  return (
    <section id={id} className="section reveal">
      <div className="wrap">
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function About() {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="about-photo">
          {photoOk ? (
            <img src={profile.photo} alt="Aniket Adhav" width="320" height="380" loading="lazy" onError={() => setPhotoOk(false)} />
          ) : (
            <span className="about-initials" aria-hidden="true">AA</span>
          )}
        </div>
        <div className="about-text">
          {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.company} className="job">
            <div className="job-when">{e.period}</div>
            <div className="job-body">
              <h3>{e.role}</h3>
              <p className="job-co">{e.company} <span>{e.place}</span></p>
              <ul className="job-points">
                {e.points.map((p) => <li key={p.slice(0, 24)}>{p}</li>)}
              </ul>
              <Tags list={e.stack} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Tags({ list }) {
  return <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function Work() {
  return (
    <Section id="work" title="Work">
      <article className="featured">
        <div className="featured-head">
          <p className="featured-kind">Company project</p>
          <h3>{featured.name}</h3>
          <p className="featured-summary">{featured.summary}</p>
          <div className="featured-links">
            {featured.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{l}</a>)}
          </div>
          <Tags list={featured.stack} />
        </div>
        <dl className="features">
          {featured.features.map(([t, d]) => (
            <div key={t} className="feature"><dt>{t}</dt><dd>{d}</dd></div>
          ))}
        </dl>
      </article>

      <h3 className="sub-title">Personal projects</h3>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.name} className="project">
            <img src={p.image} alt={"Screenshot of " + p.name} width="900" height="560" loading="lazy" decoding="async" />
            <div className="project-body">
              <h4>{p.name} <span>{p.when}</span></h4>
              <p>{p.text}</p>
              <Tags list={p.stack} />
              <div className="project-links">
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
    <Section id="skills" title="Skills">
      <dl className="skills">
        {skills.map(([group, list]) => (
          <div key={group} className="skill-row"><dt>{group}</dt><dd>{list.join(", ")}</dd></div>
        ))}
      </dl>
      <h3 className="sub-title">Education</h3>
      <ul className="edu">
        {education.map((e) => (
          <li key={e.title}><div><strong>{e.title}</strong><span>{e.place}</span></div><span className="edu-when">{e.when}</span></li>
        ))}
      </ul>
    </Section>
  );
}
