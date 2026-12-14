import React from "react";
import ReactDOM from "react-dom";

import App from "./components/App";

// ?bg=ede6da paints the page in the host page's color (the portfolio embeds it on sand)
const bg = new URLSearchParams(window.location.search).get("bg");
if (bg && /^[0-9a-f]{3,8}$/i.test(bg)) document.documentElement.style.setProperty("--page-bg", `#${bg}`);

// ?embed: the host page does the scrolling. Report our height up so the host can size the frame to fit,
// and take the host's window height (?vh=, or a later "notapipe-vh" message) in place of our own 100vh.
const params = new URLSearchParams(window.location.search);
if (params.has("embed") && window.parent !== window) {
  const root = document.documentElement;
  root.classList.add("embedded");
  const setVh = (vh) => { if (+vh > 0) root.style.setProperty("--vh", `${+vh}px`); };
  setVh(params.get("vh"));
  window.addEventListener("message", (e) => { if (e.data && e.data.type === "notapipe-vh") setVh(e.data.vh); });
  let last = 0;
  const report = () => {
    const h = Math.ceil(document.getElementById("container").getBoundingClientRect().height);
    if (h && Math.abs(h - last) > 1) { last = h; window.parent.postMessage({ type: "notapipe-height", h }, "*"); }
  };
  new ResizeObserver(report).observe(document.getElementById("container"));
  window.addEventListener("load", report);
}

ReactDOM.render(<App />, document.getElementById("container"));
