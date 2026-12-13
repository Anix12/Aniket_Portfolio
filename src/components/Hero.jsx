import { useEffect, useRef } from "react";
import { profile, marquee } from "../data";
import { pixelJump } from "../pixelJump";
import { openResume, prefetchResume } from "./ResumeViewer";

// The name is drawn as thousands of particles. Move the pointer (or a finger) through it and they scatter, then snap back.
function useParticleName(canvasRef, text) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts = [], raf = 0, w = 0, h = 0, dpr = 1, visible = true, first = true;
    const mouse = { x: -9999, y: -9999 };
    const wake = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(draw); };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      off.width = w; off.height = h;
      const o = off.getContext("2d");
      let size = Math.min(h * 0.9, w / (text.length * 0.62));
      o.font = `800 ${size}px Unbounded, system-ui, sans-serif`;
      if (o.measureText(text).width > w) { size *= w / o.measureText(text).width; o.font = `800 ${size}px Unbounded, system-ui, sans-serif`; }
      o.textAlign = "left"; o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, 0, h / 2);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = w < 600 ? 4 : 5;
      const next = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap)
          if (data[(y * w + x) * 4 + 3] > 128) {
            const old = parts[next.length];
            // first load: every dot starts somewhere random and flies into its letter
            next.push({ tx: x, ty: y, x: old ? old.x : (first ? Math.random() * w : x), y: old ? old.y : (first ? Math.random() * h * 1.6 - h * 0.3 : y), vx: 0, vy: 0, r: gap * 0.42, k: 0.02 + Math.random() * 0.05 });
          }
      parts = next; first = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      let moving = 0;
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { const f = (6400 - d2) / 6400 * 6; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (p.tx - p.x) * p.k; p.vy += (p.ty - p.y) * p.k;
        p.k = Math.min(0.06, p.k + 0.0006);
        p.vx *= 0.8; p.vy *= 0.8;
        p.x += p.vx; p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.05 || Math.abs(p.tx - p.x) > 0.5) moving++;
        ctx.fillRect(p.x, p.y, p.r * 2, p.r * 2);
      }
      // nothing moving and no pointer near: stop the loop until the pointer comes back (saves battery, keeps scrolling smooth)
      raf = moving && visible ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; mouse.x = t.clientX - r.left; mouse.y = t.clientY - r.top; wake(); };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const ro = new ResizeObserver(() => { build(); if (reduce) { parts.forEach((p) => { p.x = p.tx; p.y = p.ty; }); draw(); cancelAnimationFrame(raf); raf = 0; } else wake(); });
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); });

    // don't wait long for the web font: start within 350 ms either way
    const fontReady = document.fonts ? Promise.race([document.fonts.load("800 40px Unbounded"), new Promise((r) => setTimeout(r, 350))]) : Promise.resolve();
    // the dots fly in right after the boot screen lifts
    const booted = document.documentElement.classList.contains("booted") ? Promise.resolve() : new Promise((r) => window.addEventListener("booted", r, { once: true }));
    Promise.all([fontReady, booted]).then(() => { ro.observe(canvas); io.observe(canvas); });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("touchmove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("touchend", onLeave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("touchmove", onMove); canvas.removeEventListener("pointerleave", onLeave); canvas.removeEventListener("touchend", onLeave); };
  }, [canvasRef, text]);
}

export function Hero() {
  const ref = useRef(null);
  useParticleName(ref, "ANIKET");
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <p className="hero-hello">Hi, I'm</p>
        <h1 className="sr-only">Aniket Adhav, {profile.role}</h1>
        <canvas ref={ref} className="hero-name" aria-hidden="true" />
        <div className="hero-foot">
          <p className="hero-role">Adhav. <span>Software engineer in {profile.location}.</span></p>
          <div className="hero-side">
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-light" href="#work" onClick={(e) => pixelJump(e, "#work")}>See my work</a>
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={openResume} onMouseEnter={prefetchResume} onFocus={prefetchResume}>Resume</a>
            </div>
          </div>
        </div>
        <p className="hero-hint" aria-hidden="true">Move your cursor through the name</p>
      </div>
      <div className="marquee" aria-label="Technologies I work with">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => <span key={i} aria-hidden={i >= marquee.length}>{t}</span>)}
        </div>
      </div>
    </header>
  );
}
