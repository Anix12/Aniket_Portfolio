import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The boot screen opens by itself in CSS (shutters at ~1.8 s, gone at 2.5 s). Start the hero intro as the shutters open.
const boot = document.getElementById("boot");
const start = () => { if (!document.documentElement.classList.contains("booted")) { document.documentElement.classList.add("booted"); window.dispatchEvent(new Event("booted")); } };
if (boot) {
  setTimeout(start, Math.max(0, 1850 - performance.now()));
  setTimeout(() => { start(); boot.remove(); }, Math.max(0, 2600 - performance.now()));
} else {
  start();
}
