// "See my work": the screen fills with pixels, a short load counter runs, the page jumps to the
// section underneath, then the pixels dissolve away to reveal it. One canvas, drawn incrementally.
let busy = false;

export function pixelJump(e, hash, label) {
  if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) return;
  const target = document.querySelector(hash);
  if (!target || busy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // normal link scroll
  e?.preventDefault();
  busy = true;

  const W = window.innerWidth, H = window.innerHeight;
  const size = W < 640 ? 30 : 44;
  const cols = Math.ceil(W / size), rows = Math.ceil(H / size), N = cols * rows;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const wrap = document.createElement("div");
  wrap.className = "px-wrap";
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr; canvas.height = H * dpr;
  const hud = document.createElement("div");
  hud.className = "px-hud";
  hud.innerHTML = `<p class="px-path">${label || hash.slice(1)}</p><p class="px-count">Loading 0%</p><div class="px-bar"><span></span></div>`;
  wrap.append(canvas, hud);
  document.body.appendChild(wrap);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const count = hud.querySelector(".px-count"), bar = hud.querySelector(".px-bar span");

  // random order, but biased to sweep roughly from the click point outward
  const ox = e?.clientX ?? W / 2, oy = e?.clientY ?? H / 2;
  const order = (bias) => {
    const a = [];
    for (let i = 0; i < N; i++) {
      const cx = (i % cols) * size + size / 2, cy = Math.floor(i / cols) * size + size / 2;
      a.push([i, Math.hypot(cx - ox, cy - oy) / Math.hypot(W, H) * bias + Math.random()]);
    }
    return a.sort((p, q) => p[1] - q[1]).map((p) => p[0]);
  };
  const colour = () => { const r = Math.random(); return r < 0.07 ? "#d8ff5a" : r < 0.3 ? "#3127ff" : "#0f0f1e"; };

  const IN = 560, HOLD = 380, OUT = 620;
  const fillOrder = order(1.6), clearOrder = order(-1.2);
  let done = 0, cleared = 0, jumped = false, t0 = performance.now();

  const frame = (now) => {
    const t = now - t0;
    if (t < IN) {
      const upto = Math.floor(N * (t / IN));
      for (; done < upto; done++) {
        const i = fillOrder[done];
        ctx.fillStyle = colour();
        ctx.fillRect((i % cols) * size, Math.floor(i / cols) * size, size - 1, size - 1);
      }
      const p = Math.round((t / (IN + HOLD)) * 100);
      count.textContent = `Loading ${p}%`; bar.style.transform = `scaleX(${p / 100})`;
    } else if (t < IN + HOLD) {
      if (!jumped) {
        ctx.fillStyle = "#0f0f1e"; ctx.fillRect(0, 0, W, H);
        hud.classList.add("px-on");
        // jump while fully covered
        const top = hash === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 70);
        window.scrollTo({ top, behavior: "instant" });
        history.replaceState(null, "", hash === "#top" ? location.pathname + location.search : hash);
        jumped = true;
      }
      const p = Math.round(((t) / (IN + HOLD)) * 100);
      count.textContent = `Loading ${Math.min(100, p)}%`; bar.style.transform = `scaleX(${Math.min(1, p / 100)})`;
    } else if (t < IN + HOLD + OUT) {
      hud.classList.add("px-off");
      const upto = Math.floor(N * ((t - IN - HOLD) / OUT));
      for (; cleared < upto; cleared++) {
        const i = clearOrder[cleared];
        const x = (i % cols) * size, y = Math.floor(i / cols) * size;
        ctx.clearRect(x - 1, y - 1, size + 1, size + 1);
        if (Math.random() < 0.12) { ctx.fillStyle = "#d8ff5a"; ctx.fillRect(x + size * 0.35, y + size * 0.35, size * 0.3, size * 0.3); }
      }
      // fade the leftover sparks along with the last cells
      canvas.style.opacity = String(1 - Math.max(0, (t - IN - HOLD - OUT * 0.7) / (OUT * 0.3)));
    } else {
      wrap.remove();
      busy = false;
      if (hash !== "#top") { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
      return;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
