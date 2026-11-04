# Project rules

- Site-wide motion layers (progress bar, cursor light, tap pulse, page curtain, auto title/image reveals) live in `src/components/motion/` and mount once via `GlobalMotion` in `App.tsx` — keeps effects consistent across pages without editing each section.
- Auto reveals use data attributes plus CSS individual transform properties (`translate`, `scale`, `clip-path`) — they compose with framer-motion's inline `transform` instead of overriding it; never hide elements already on screen at load.
- Home sections are wrapped in static `ScrollScene` markers (`relative z-[2]`, read by SectionDots) — never animate whole sections on scroll (transform/opacity on full sections caused heavy repaint jank); the wrapper must stay above the fixed starfield canvas.
- Never put CSS `filter: blur()` on elements that animate (e.g. aurora ribbons) or animate `filter` in framer-motion — use radial gradients / opacity instead; it was the main mobile scroll-jank cause.
- Phones get no live `backdrop-filter` (overridden in `index.css`) — glass surfaces use near-opaque backgrounds there.
- Every motion layer must respect `prefers-reduced-motion` and skip cursor effects on touch devices.
