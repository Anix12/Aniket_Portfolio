import { useState } from "react";
import { profile } from "../data";

const empty = { name: "", email: "", message: "" };

export function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", text: "" });
    try {
      const { default: emailjs } = await import("@emailjs/browser"); // loaded only when someone sends
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setForm(empty); // clear only after it was sent
      setStatus({ state: "sent", text: "Message sent. I'll reply by email soon." });
    } catch {
      setStatus({ state: "error", text: "The message didn't send. Your text is still here, so try again or email me directly." });
    }
  };

  return (
    <section id="contact" className="section reveal contact">
      <div className="wrap contact-grid">
        <div>
          <h2 className="section-title">Contact</h2>
          <p className="contact-lead">Hiring for a software engineering role, or want to talk about a project? Write to me.</p>
          <ul className="contact-links">
            <li><a href={"mailto:" + profile.email}>{profile.email}</a></li>
            <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a></li>
            <li><a href={profile.links.x} target="_blank" rel="noopener noreferrer">X</a></li>
          </ul>
        </div>
        <form className="form" onSubmit={send}>
          <label>Name<input name="name" required value={form.name} onChange={set} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required value={form.email} onChange={set} autoComplete="email" /></label>
          <label>Message<textarea name="message" required rows="5" value={form.message} onChange={set} /></label>
          <button className="btn btn-solid" type="submit" disabled={status.state === "sending"}>
            {status.state === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className={"form-status " + status.state} role="status">{status.text}</p>
        </form>
      </div>
    </section>
  );
}
