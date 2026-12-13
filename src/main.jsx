import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The boot screen lifts by itself in CSS (at 1.5 s, even if this script is slow). Here: start the hero intro as it lifts.
const boot = document.getElementById("boot");
const start = () => { document.documentElement.classList.add("booted"); window.dispatchEvent(new Event("booted")); };
if (boot) {
  boot.addEventListener("animationstart", (e) => { if (e.animationName === "bt-lift") setTimeout(start, 250); });
  boot.addEventListener("animationend", (e) => { if (e.animationName === "bt-lift") boot.remove(); });
  try { sessionStorage.setItem("booted", "1"); } catch (e) {}
  // safety net: never leave the page waiting
  setTimeout(() => { start(); boot.remove(); }, Math.max(0, 2600 - performance.now()));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { boot.remove(); start(); }
} else {
  start();
}
