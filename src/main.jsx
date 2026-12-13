import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Lift the boot screen once the app is on screen and the boot lines have played (about 1.4 s), then start the hero intro.
const boot = document.getElementById("boot");
const start = () => { document.documentElement.classList.add("booted"); window.dispatchEvent(new Event("booted")); };
if (boot && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const wait = Math.max(0, 1450 - performance.now());
  setTimeout(() => {
    boot.classList.add("done");
    try { sessionStorage.setItem("booted", "1"); } catch (e) {}
    setTimeout(start, 250);
    setTimeout(() => boot.remove(), 800);
  }, wait);
} else {
  boot && boot.remove();
  start();
}
