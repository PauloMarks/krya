# Project rules

- Site-wide motion layers (progress bar, cursor light, tap pulse, page curtain, auto title/image reveals) live in `src/components/motion/` and mount once via `GlobalMotion` in `App.tsx` — keeps effects consistent across pages without editing each section.
- Auto reveals use data attributes plus CSS individual transform properties (`translate`, `scale`, `clip-path`) — they compose with framer-motion's inline `transform` instead of overriding it; never hide elements already on screen at load.
- Home sections are wrapped in static `ScrollScene` markers (`relative z-[2]`, read by SectionDots) — never animate whole sections on scroll (transform/opacity on full sections caused heavy repaint jank); the wrapper must stay above the fixed starfield canvas.
- Never put CSS `filter: blur()` on elements that animate (e.g. aurora ribbons) or animate `filter` in framer-motion — use radial gradients / opacity instead; it was the main mobile scroll-jank cause.
- Phones get no live `backdrop-filter` (overridden in `index.css`) — glass surfaces use near-opaque backgrounds there.
- Every motion layer must respect `prefers-reduced-motion` and skip cursor effects on touch devices.
- A shared MotionConfig respects the system motion preference across legacy Framer transitions; bespoke effects also handle the preference explicitly.
- Shared navigation and language selection mount once inside the router; internal links use React Router so anchor links work from every page.
- Material finishes and typography sizes belong in global semantic CSS tokens; Button variants share action-gradient and blue-soft treatments, with scoped action tokens unaffected by scroll accents, to prevent divergent CTA styles.
- Hero parallax uses five independent, bounded depths defined in `src/lib/parallax.ts`; write CSS properties in one scheduled frame, pause offscreen, retain gentle scroll depth on touch, and stop for reduced motion to preserve cinematic depth without expensive renders.
- Generated architectural imagery is decorative; product previews reuse existing portfolio assets and never imply new client work, while authentic portraits remain unchanged.
- Chapter progression observes individual method steps without pinning or transforming whole sections, keeping normal scrolling and reading order intact.
- Portfolio details use the existing accessible Dialog primitive; interaction effects stay on image/actions rather than the entire non-clickable article to preserve reading stability and keyboard access.
- Animated gradient text paints each transformed word with the shared gradient and keeps glyph-safe mask bounds, preventing transparent words and clipped ascenders.
- Ambient canvas uses shared CSS color tokens, caps density/resolution, freezes during scrolling and hidden tabs, and draws one static frame for reduced motion so atmosphere never competes with reading.
- Pricing presentation is shared through PricingPlanCard; callers supply unchanged plan data and contact URLs so home and service pages stay consistent without changing commercial rules.
- ServiceArtwork uses only decorative architecture behind page content; keep it separate from genuine project screenshots and portraits to avoid implying invented work.
- Uploaded hero artwork uses a CDN asset pointer on the existing atmosphere parallax plane; preserve its original pixels and keep internal-page artwork independent.
