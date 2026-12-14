import React from "react";
import ReactDOM from "react-dom";

import App from "./components/App";

// ?bg=ede6da paints the page in the host page's color (the portfolio embeds it on sand)
const bg = new URLSearchParams(window.location.search).get("bg");
if (bg && /^[0-9a-f]{3,8}$/i.test(bg)) document.documentElement.style.setProperty("--page-bg", `#${bg}`);

ReactDOM.render(<App />, document.getElementById("container"));
