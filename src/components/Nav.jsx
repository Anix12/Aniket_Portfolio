import { useEffect, useState } from "react";
import { profile } from "../data";
import { pixelJump } from "../pixelJump";
import { openResume, prefetchResume } from "./ResumeViewer";

const items = [["About", "#about"], ["Experience", "#experience"], ["Work", "#work"], ["Skills", "#skills"], ["Contact", "#contact"]];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"nav" + (scrolled ? " nav-scrolled" : "") + (open ? " nav-open" : "")}>
      <div className="wrap nav-row">
        <a className="nav-name" href="#top" onClick={(e) => { setOpen(false); pixelJump(e, "#top", "home"); }}>Aniket Adhav</a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-menu" className="nav-menu">
          {items.map(([label, href]) => (
            <li key={href}><a href={href} onClick={(e) => { setOpen(false); pixelJump(e, href); }}>{label}</a></li>
          ))}
          <li><a className="nav-resume" href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={(e) => { setOpen(false); openResume(e); }} onMouseEnter={prefetchResume} onFocus={prefetchResume}>Resume</a></li>
        </ul>
      </div>
    </nav>
  );
}
