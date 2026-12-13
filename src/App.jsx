import { useEffect } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About, Experience, Work, Skills } from "./components/Sections";
import { Contact } from "./components/Contact";
import { profile } from "./data";

export default function App() {
  // Sections ease in once as they reach the screen (skipped when the visitor prefers less motion)
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <Hero />
      <main>
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}
