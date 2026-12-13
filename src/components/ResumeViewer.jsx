import { useEffect, useRef, useState } from "react";
import { profile } from "../data";

// pdf.js is loaded only when someone wants the resume (hover, focus or click), never on page load.
let pdfLib;
const loadPdfLib = () =>
  (pdfLib ||= Promise.all([import("pdfjs-dist"), import("pdfjs-dist/build/pdf.worker.min.js?url")]).then(([lib, worker]) => {
    const pdfjs = lib.default || lib;
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    return pdfjs;
  }));

export const prefetchResume = () => { loadPdfLib().catch(() => {}); };

// Plain left click opens the on-page viewer; Ctrl/Cmd/middle click still opens the PDF in a new tab.
export function openResume(e) {
  if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) return;
  e?.preventDefault();
  const r = e?.currentTarget?.getBoundingClientRect?.();
  window.dispatchEvent(new CustomEvent("resume:open", { detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null }));
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ResumeViewer() {
  const [state, setState] = useState("closed"); // closed | open | closing
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [progress, setProgress] = useState(0);
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const pagesRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onOpen = (e) => {
      lastFocus.current = document.activeElement;
      setOrigin(e.detail ? { x: e.detail.x + "px", y: e.detail.y + "px" } : { x: "50%", y: "50%" });
      setStatus("loading");
      setProgress(0);
      setState("open");
    };
    window.addEventListener("resume:open", onOpen);
    return () => window.removeEventListener("resume:open", onOpen);
  }, []);

  const close = () => {
    if (state !== "open") return;
    if (reduced()) return setState("closed");
    setState("closing");
    setTimeout(() => setState("closed"), 520);
  };

  // lock page scroll, Esc to close, focus handling
  useEffect(() => {
    if (state === "closed") {
      document.documentElement.classList.remove("rv-lock");
      lastFocus.current?.focus?.();
      return;
    }
    document.documentElement.classList.add("rv-lock");
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // render the PDF pages to canvases once the viewer is open
  useEffect(() => {
    if (state !== "open") return;
    let cancelled = false;
    let doc;
    (async () => {
      try {
        const pdfjs = await loadPdfLib();
        const task = pdfjs.getDocument(profile.resume);
        task.onProgress = ({ loaded, total }) => total && !cancelled && setProgress(Math.min(99, Math.round((loaded / total) * 100)));
        doc = await task.promise;
        const holder = pagesRef.current;
        if (cancelled || !holder) return;
        holder.textContent = "";
        const width = Math.min(holder.clientWidth || 800, 860);
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const vp = page.getViewport({ scale: (width / base.width) * dpr });
          const canvas = document.createElement("canvas");
          canvas.width = vp.width;
          canvas.height = vp.height;
          canvas.setAttribute("aria-hidden", "true");
          await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
          if (cancelled) return;
          const sheet = document.createElement("div");
          sheet.className = "rv-sheet";
          sheet.style.animationDelay = `${(n - 1) * 0.25}s`;
          sheet.appendChild(canvas);
          holder.appendChild(sheet);
        }
        setProgress(100);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; doc?.destroy?.(); };
  }, [state === "open"]); // eslint-disable-line react-hooks/exhaustive-deps

  if (state === "closed") return null;

  return (
    <div
      className={"rv rv-" + state}
      style={{ "--ox": origin.x, "--oy": origin.y }}
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.name}'s resume`}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="rv-bar">
        <p className="rv-title">Resume <span>{profile.name}</span></p>
        <div className="rv-actions">
          <a className="rv-btn rv-btn-main" href={profile.resume} download="Aniket-Adhav-Resume.pdf">Download PDF</a>
          <a className="rv-btn rv-hide-sm" href={profile.resume} target="_blank" rel="noopener noreferrer">Open in new tab</a>
          <button ref={closeRef} className="rv-close" onClick={close} aria-label="Close resume">×</button>
        </div>
      </div>
      <div className="rv-body" onClick={(e) => e.target === e.currentTarget && close()}>
        {status === "loading" && (
          <div className="rv-loading" role="status">
            <p>Printing resume… {progress}%</p>
            <div className="rv-meter"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
          </div>
        )}
        {status === "error" && (
          <div className="rv-loading" role="alert">
            <p>The preview couldn't load here.</p>
            <a className="rv-btn rv-btn-main" href={profile.resume} target="_blank" rel="noopener noreferrer">Open the PDF</a>
          </div>
        )}
        <div className="rv-pages" ref={pagesRef} />
      </div>
    </div>
  );
}
