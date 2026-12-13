import { useEffect } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About, Experience, Work, Skills } from "./components/Sections";
import { Contact } from "./components/Contact";
import { ResumeViewer } from "./components/ResumeViewer";
import { Terminal } from "./components/Terminal";
import { profile } from "./data";

export default function App() {
  // reading progress bar (one cheap transform per scroll)
  useEffect(() => {
    const bar = document.querySelector(".progress");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; ticking = false; });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <div className="progress" aria-hidden="true" />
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
      <ResumeViewer />
      <Terminal />
    </>
  );
}
