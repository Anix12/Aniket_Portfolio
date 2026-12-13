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

    // reading progress bar + soft light that follows the pointer
    const bar = document.querySelector(".progress");
    const onScroll = () => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
    const onMove = (e) => { document.documentElement.style.setProperty("--mx", e.clientX + "px"); document.documentElement.style.setProperty("--my", e.clientY + "px"); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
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
