import { createRoot } from "react-dom/client";
import App from "./App.tsx";

// Display (Cormorant) — kept for backward compat
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/cormorant-garamond/700.css";

// Editorial display — Fraunces (variable optical-size) for Hero/Display
import "@fontsource-variable/fraunces/index.css";
// Italic accent serif for editorial drop-caps & emphasis
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";

// Body — Manrope
import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";

// Mono — JetBrains Mono variable for labels/captions
import "@fontsource-variable/jetbrains-mono/index.css";

import "./index.css";
import "./styles/hox.css";

createRoot(document.getElementById("root")!).render(<App />);
