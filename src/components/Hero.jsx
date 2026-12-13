import { useEffect, useRef } from "react";
import { profile, marquee } from "../data";

// The name is drawn as thousands of particles. Move the pointer (or a finger) through it and they scatter, then snap back.
function useParticleName(canvasRef, text) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts = [], raf = 0, w = 0, h = 0, dpr = 1;
    const mouse = { x: -9999, y: -9999 };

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
      o.textAlign = "left"; o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, 0, h / 2);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = w < 600 ? 3 : 4;
      const next = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap)
          if (data[(y * w + x) * 4 + 3] > 128) {
            const old = parts[next.length];
            next.push({ tx: x, ty: y, x: old ? old.x : Math.random() * w, y: old ? old.y : h + Math.random() * h, vx: 0, vy: 0, r: gap * 0.42 });
          }
      parts = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { const f = (6400 - d2) / 6400 * 6; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (p.tx - p.x) * 0.06; p.vy += (p.ty - p.y) * 0.06;
        p.vx *= 0.78; p.vy *= 0.78;
        p.x += p.vx; p.y += p.vy;
        ctx.fillRect(p.x, p.y, p.r * 2, p.r * 2);
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; mouse.x = t.clientX - r.left; mouse.y = t.clientY - r.top; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const ro = new ResizeObserver(() => { build(); if (reduce) { parts.forEach((p) => { p.x = p.tx; p.y = p.ty; }); draw(); cancelAnimationFrame(raf); } });

    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      ro.observe(canvas);
      if (!reduce) { raf = requestAnimationFrame(draw); }
    });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("touchmove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("touchend", onLeave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("touchmove", onMove); canvas.removeEventListener("pointerleave", onLeave); canvas.removeEventListener("touchend", onLeave); };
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
              <a className="btn btn-light" href="#work">See my work</a>
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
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
