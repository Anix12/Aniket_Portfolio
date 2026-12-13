import { useEffect, useRef, useState } from "react";
import { profile, about, experience, companyProjects, projects, skills, education, stats } from "../data";
import { openResume } from "./ResumeViewer";
import { pixelJump } from "../pixelJump";

// A line is a string or a list of parts: { t: text, c: class, href: link, run: command to run on click }.
const L = (...parts) => parts.map((p) => (typeof p === "string" ? { t: p } : p));
const cmd = (name, label) => ({ t: label || name, c: "tm-cmd", run: name });
const link = (t, href) => ({ t, c: "tm-link", href });
const hl = (t) => ({ t, c: "tm-hl" });
const dim = (t) => ({ t, c: "tm-dim" });

const allProjects = [...companyProjects.map((p) => ({ ...p, company: true })), ...projects];
const allSkills = skills.flatMap(([, list]) => list).sort((a, b) => b.length - a.length); // longest first: "JavaScript" before "Java"
const goTo = (hash) => {
  const el = document.querySelector(hash);
  if (!el) return;
  if (hash === "#work") return pixelJump(null, "#work");
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
};

const COMMANDS = {
  help: () => [
    L(dim("Type a command, or just ask a question in plain words.")),
    "",
    L(cmd("whoami"), dim("        who I am")),
    L(cmd("skills"), dim("        what I work with")),
    L(cmd("experience"), dim("    where I work and what I built")),
    L(cmd("projects"), dim("      everything I've built (try "), cmd("project 1"), dim(")")),
    L(cmd("education"), dim("     degrees")),
    L(cmd("stats"), dim("         numbers at a glance")),
    L(cmd("contact"), dim("       how to reach me")),
    L(cmd("resume"), dim("        open my resume")),
    L(cmd("goto work"), dim("     jump to a section on the page")),
    L(cmd("clear"), dim("         wipe the screen   "), cmd("exit"), dim("  close")),
    "",
    L(dim("Keys: ↑ ↓ history · Tab completes · Esc closes")),
  ],
  whoami: () => [
    L(hl(profile.name), " — ", profile.role, ", ", profile.location),
    "",
    profile.intro,
  ],
  about: () => about.map((p) => p).flatMap((p, i) => (i ? ["", p] : [p])),
  skills: () => skills.map(([group, list]) => L(hl(group.padEnd(16)), list.join(", "))),
  experience: () =>
    experience.flatMap((e) => [
      L(hl(e.role), " @ ", e.company),
      L(dim(`${e.period} · ${e.place}`)),
      "",
      ...e.points.map((p) => "• " + p),
    ]),
  projects: () => [
    L(dim("Company products")),
    ...companyProjects.map((p, i) => L(cmd(`project ${i + 1}`, `[${i + 1}]`), " ", hl(p.name))),
    "",
    L(dim("Personal projects")),
    ...projects.map((p, i) => L(cmd(`project ${i + 1 + companyProjects.length}`, `[${i + 1 + companyProjects.length}]`), " ", hl(p.name), dim(" · " + p.stack.join(", ")))),
    "",
    L(dim("Type "), cmd("project 1"), dim(" for details, or "), cmd("goto work"), dim(" to see them on the page.")),
  ],
  project: (arg) => {
    const n = parseInt(arg, 10);
    const p = allProjects[n - 1] || allProjects.find((x) => arg && x.name.toLowerCase().includes(arg.toLowerCase()));
    if (!p) return [L({ t: `No project "${arg || ""}". `, c: "tm-err" }, dim("Type "), cmd("projects"), dim(" for the list."))];
    const lines = [L(hl(p.name), p.company ? dim("  · company project") : dim("  · " + (p.when || "")))];
    lines.push("", p.summary || p.text);
    if (p.features) lines.push("", ...p.features.map(([f, d]) => L("• ", hl(f), " — ", d)));
    lines.push("", L(dim("Stack: "), p.stack.join(", ")));
    const links = [...(p.links || []), ...(p.live ? [["Live", p.live]] : []), ...(p.code ? [["Code", p.code]] : [])];
    if (links.length) lines.push(L(dim("Links: "), ...links.flatMap(([t, h], i) => [...(i ? [dim("  ")] : []), link(t, h)])));
    return lines;
  },
  education: () => education.flatMap((e) => [L(hl(e.title)), L(dim(`${e.place} · ${e.when}`))]),
  stats: () => stats.map(([n, label]) => L(hl(n.padEnd(7)), label)),
  contact: () => [
    L(dim("Email    "), link(profile.email, `mailto:${profile.email}`)),
    L(dim("GitHub   "), link(profile.links.github.replace("https://", ""), profile.links.github)),
    L(dim("LinkedIn "), link(profile.links.linkedin.replace("https://", ""), profile.links.linkedin)),
    L(dim("LeetCode "), link(profile.links.leetcode.replace("https://", ""), profile.links.leetcode)),
    "",
    L(dim("Or use the form: "), cmd("goto contact")),
  ],
  resume: (_, ctx) => { ctx.close(); setTimeout(() => openResume(), 280); return [L(dim("Opening resume…"))]; },
  goto: (arg, ctx) => {
    const where = (arg || "").replace(/^#/, "").toLowerCase();
    const ok = ["about", "experience", "work", "skills", "contact", "top"];
    if (!ok.includes(where)) return [L({ t: "Where to? ", c: "tm-err" }, ...ok.flatMap((s, i) => [...(i ? [dim(" ")] : []), cmd("goto " + s, s)]))];
    ctx.close();
    setTimeout(() => goTo("#" + where), 280);
    return [L(dim(`Going to ${where}…`))];
  },
  ls: () => [L(hl("about.txt  "), hl("skills.json  "), hl("projects/  "), hl("resume.pdf  "), { t: ".secret", c: "tm-dim" })],
  cat: (arg) => {
    const f = (arg || "").toLowerCase();
    if (f.startsWith("about")) return COMMANDS.about();
    if (f.startsWith("skills")) return [JSON.stringify(Object.fromEntries(skills), null, 2)];
    if (f.startsWith("resume")) return [L(dim("It's a PDF. Try "), cmd("resume"), dim("."))];
    if (f.startsWith(".secret")) return [L("I debug with console.log and I'm not sorry. Also: ", cmd("sudo hire-aniket"))];
    return [L({ t: `cat: ${arg || ""}: no such file`, c: "tm-err" })];
  },
  sudo: (arg, ctx) => {
    if ((arg || "").includes("hire")) { ctx.close(); setTimeout(() => goTo("#contact"), 280); return [L(hl("Permission granted."), " Taking you to the contact form…")]; }
    if ((arg || "").includes("rm")) return [L({ t: "Nice try. This portfolio is staying.", c: "tm-err" })];
    return [L({ t: "sudo: you're not root here. ", c: "tm-err" }, dim("But "), cmd("sudo hire-aniket"), dim(" works."))];
  },
  date: () => [new Date().toString()],
  echo: (arg) => [arg || ""],
  history: (_, ctx) => ctx.history.map((h, i) => L(dim(String(i + 1).padStart(3) + "  "), h)),
  clear: (_, ctx) => { ctx.clear(); return null; },
  exit: (_, ctx) => { ctx.close(); return null; },
};
const ALIASES = { about: "about", me: "whoami", who: "whoami", skill: "skills", stack: "skills", exp: "experience", work: "projects", projects: "projects", edu: "education", cv: "resume", email: "contact", hire: "contact", cls: "clear", quit: "exit", close: "exit", open: "project", man: "help", "?": "help" };

// Plain-language questions: match keywords to an answer. Order matters: the first rule that matches wins.
const has = (q, ...words) => words.some((w) => q.includes(w));
function answer(q, ctx) {
  const tech = allSkills.find((s) => q.includes(s.toLowerCase().split(" (")[0])) || ["node", "react", "java", "php", "mongo", "laravel", "aws"].find((w) => q.includes(w));
  if (has(q, "salaryroll", "salary roll", "payroll", "hr app")) return COMMANDS.project("2");
  if (has(q, "leadszone", "crm")) return has(q, "work", "job", "company") ? COMMANDS.experience() : COMMANDS.project("1");
  if (has(q, "url", "shortener")) return COMMANDS.project("3");
  if (has(q, "wanderlust", "rental", "airbnb")) return COMMANDS.project("4");
  if (has(q, "freelanc")) return COMMANDS.project("5");
  if (has(q, "resume", " cv", "cv ")) return COMMANDS.resume(null, ctx);
  if (has(q, "leetcode", "dsa", "algorithm", "problem solving")) return [L("I've solved ", hl(stats.find((s) => /leetcode/i.test(s[1]))?.[0] || "150+"), " LeetCode questions. Profile: ", link("leetcode.com/u/Aniket1221", profile.links.leetcode))];
  if (tech && has(q, "know", "use", "work with", "experience with", "good at", "familiar", "do you", "does he", "can you", "can he")) {
    const used = allProjects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(tech.toLowerCase().split(" (")[0])));
    return [L("Yes — ", hl(tech), " is part of my stack."), ...(used.length ? ["", L(dim("Used in: "), ...used.flatMap((p, i) => [...(i ? [dim(", ")] : []), cmd(`project ${allProjects.indexOf(p) + 1}`, p.name)]))] : [])];
  }
  if (has(q, "skill", "stack", "tech", "language", "framework", "tools")) return COMMANDS.skills();
  if (has(q, "available", "open to", "hiring", "hire", "job offer", "opportunit", "freelance work", "collab")) return [L("Happy to talk about roles and projects. Best way: ", link(profile.email, `mailto:${profile.email}`)), "", L(dim("Or "), cmd("sudo hire-aniket"))];
  if (has(q, "contact", "email", "mail", "reach", "phone", "linkedin", "github", "social")) return COMMANDS.contact();
  if (has(q, "experience", "job", "company", "work at", "working", "intern", "employ", "current", "you work")) return COMMANDS.experience();
  if (has(q, "project", "built", "build", "made", "portfolio", "app")) return COMMANDS.projects();
  if (has(q, "educat", "college", "degree", "study", "studied", "university", "school", "graduat")) return COMMANDS.education();
  if (has(q, "where", "location", "live", "city", "based", "pune")) return [L("Based in ", hl(profile.location), ".")];
  if (has(q, "who", "about", "yourself", "introduce", "name")) return COMMANDS.whoami();
  if (has(q, " hello", " hi ", " hey", "namaste")) return [L("Hey! 👋 Ask me anything about my work, or type "), L(cmd("help"))];
  if (has(q, "thank")) return ["Anytime. Have a great day!"];
  return [L({ t: "I don't know that one yet. ", c: "tm-err" }, dim("Try "), cmd("help"), dim(", or ask about "), cmd("skills", "skills"), dim(", "), cmd("projects", "projects"), dim(" or "), cmd("contact", "contact"), dim("."))];
}

const NAMES = [...Object.keys(COMMANDS), "goto about", "goto experience", "goto work", "goto skills", "goto contact", "sudo hire-aniket", "cat about.txt", "cat skills.json", "project 1"];

const fine = () => window.matchMedia("(pointer: fine)").matches;
const focusSoft = (el) => { if (fine()) el?.focus({ preventScroll: true }); };

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const booted = useRef(false);

  const show = () => { setClosing(false); setOpen(true); };
  const close = () => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(false);
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 260);
  };

  // ` (backtick) toggles the terminal from anywhere on the page
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "`" && !/input|textarea/i.test(e.target.tagName)) { e.preventDefault(); open ? close() : show(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!open) return;
    if (!booted.current) {
      booted.current = true;
      setLines([
        { kind: "out", l: L(dim(`Last login: ${new Date().toDateString()} on portfolio`)) },
        { kind: "out", l: L("Hi, I'm ", hl("Aniket"), ". Ask me anything about my work, or type ", cmd("help"), ".") },
      ]);
    }
    const t = setTimeout(() => focusSoft(inputRef.current), 300);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => { const b = bodyRef.current; if (b) b.scrollTop = b.scrollHeight; }, [lines]);

  const run = (raw) => {
    const text = raw.trim();
    const entry = { kind: "cmd", l: [{ t: text }] };
    if (!text) return setLines((ls) => [...ls, entry]);
    const newHistory = [...history.filter((h) => h !== text), text].slice(-50);
    setHistory(newHistory);
    setHIndex(-1);
    let cleared = false;
    const ctx = { close, clear: () => { cleared = true; }, history: newHistory };
    const [word, ...rest] = text.split(/\s+/);
    const name = word.toLowerCase();
    const arg = rest.join(" ");
    const key = COMMANDS[name] ? name : ALIASES[name];
    let out;
    try {
      out = key && (rest.length === 0 || ["project", "goto", "cat", "sudo", "echo"].includes(key)) ? COMMANDS[key](arg, ctx) : answer(" " + text.toLowerCase().replace(/[?!.,]/g, " ") + " ", ctx);
    } catch {
      out = [L({ t: "Something went wrong running that.", c: "tm-err" })];
    }
    if (cleared) return setLines([]);
    const outLines = (out || []).map((l) => ({ kind: "out", l: typeof l === "string" ? [{ t: l }] : l }));
    setLines((ls) => [...ls, entry, ...outLines].slice(-300));
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") { e.preventDefault(); run(input); setInput(""); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = hIndex < 0 ? history.length - 1 : Math.max(0, hIndex - 1);
      setHIndex(i); setInput(history[i]);
    } else if (e.key === "ArrowDown" && hIndex >= 0) {
      e.preventDefault();
      const i = hIndex + 1;
      if (i >= history.length) { setHIndex(-1); setInput(""); } else { setHIndex(i); setInput(history[i]); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.toLowerCase();
      if (!v) return;
      const match = NAMES.filter((n) => n.startsWith(v));
      if (match.length === 1) setInput(match[0]);
      else if (match.length > 1) setLines((ls) => [...ls, { kind: "cmd", l: [{ t: input }] }, { kind: "out", l: L(...match.flatMap((m, i) => [...(i ? [dim("   ")] : []), cmd(m)])) }]);
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); setLines([]); }
  };

  const part = (p, i) => {
    if (p.run) return <button key={i} type="button" className={p.c} onClick={() => { run(p.run); focusSoft(inputRef.current); }}>{p.t}</button>;
    if (p.href) return <a key={i} className={p.c} href={p.href} target={p.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">{p.t}</a>;
    return p.c ? <span key={i} className={p.c}>{p.t}</span> : p.t;
  };

  return (
    <>
      <button
        type="button"
        className={"tm-fab" + (open ? " tm-fab-hidden" : "")}
        onClick={show}
        aria-label="Open terminal: ask about my work"
        title="Ask my terminal  ( ` )"
      >
        <span aria-hidden="true">&gt;_</span>
      </button>
      {open && (
        <div className={"tm" + (closing ? " tm-closing" : "")} role="dialog" aria-label="Portfolio terminal">
          <div className="tm-bar">
            <p className="tm-title"><span className="tm-dot" aria-hidden="true" />aniket@portfolio:~</p>
            <button type="button" className="tm-x" onClick={close} aria-label="Close terminal">×</button>
          </div>
          <div className="tm-body" ref={bodyRef} onClick={(e) => { if (!window.getSelection()?.toString() && e.target === e.currentTarget) inputRef.current?.focus({ preventScroll: true }); }} aria-live="polite">
            {lines.map((ln, i) => (
              <div key={i} className={"tm-line" + (ln.kind === "cmd" ? " tm-in" : "")}>
                {ln.kind === "cmd" && <span className="tm-ps" aria-hidden="true">❯ </span>}
                {ln.l.length ? ln.l.map(part) : " "}
              </div>
            ))}
            <label className="tm-line tm-in tm-prompt">
              <span className="tm-ps" aria-hidden="true">❯ </span>
              <span className="sr-only">Command</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck="false"
                enterKeyHint="send"
                placeholder={lines.length <= 2 ? "try: what tech do you use?" : ""}
              />
            </label>
          </div>
          <div className="tm-chips" aria-label="Quick commands">
            {["help", "whoami", "skills", "projects", "experience", "contact", "resume"].map((c) => (
              <button type="button" key={c} onClick={() => { run(c); focusSoft(inputRef.current); }}>{c}</button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
