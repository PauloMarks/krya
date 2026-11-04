# Project rules

- Site-wide motion layers (progress bar, cursor light, tap pulse, page curtain, auto title/image reveals) live in `src/components/motion/` and mount once via `GlobalMotion` in `App.tsx` — keeps effects consistent across pages without editing each section.
- Auto reveals use data attributes plus CSS individual transform properties (`translate`, `scale`, `clip-path`) — they compose with framer-motion's inline `transform` instead of overriding it; never hide elements already on screen at load.
- Home sections are wrapped in `ScrollScene` (transform/opacity only, `relative z-[2]`) — the wrapper must keep a z-index above the fixed starfield canvas, and sections inside must not rely on `position: fixed/sticky`.
- Every motion layer must respect `prefers-reduced-motion` and skip cursor effects on touch devices.
