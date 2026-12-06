import { useEffect } from "react";

const TILT = ".glass-premium, .plan-ledger, .service-deliverable";
const MAGNET = ".btn-diamond, .contact-fab, .hox-button";

/**
 * Pointer-driven depth: 3D tilt + light sheen on cards, magnetic pull on buttons.
 * Delegated listeners, one rAF write per frame, fine pointers only, off for reduced motion.
 */
const InteractiveDepth = () => {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let card: HTMLElement | null = null;
    let btn: HTMLElement | null = null;
    let x = 0, y = 0;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
      el.style.removeProperty("--mag-x");
      el.style.removeProperty("--mag-y");
      el.removeAttribute("data-depth-active");
    };

    const paint = () => {
      frame = 0;
      if (card) {
        const r = card.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-py * 6).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
        card.style.setProperty("--sheen-x", `${((px + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty("--sheen-y", `${((py + 0.5) * 100).toFixed(1)}%`);
        card.setAttribute("data-depth-active", "");
      }
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mag-x", `${((x - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
        btn.style.setProperty("--mag-y", `${((y - r.top - r.height / 2) * 0.28).toFixed(1)}px`);
        btn.setAttribute("data-depth-active", "");
      }
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as Element | null;
      const nextCard = (t?.closest?.(TILT) as HTMLElement) || null;
      const nextBtn = (t?.closest?.(MAGNET) as HTMLElement) || null;
      if (nextCard !== card) { reset(card); card = nextCard; }
      if (nextBtn !== btn) { reset(btn); btn = nextBtn; }
      if (!frame && (card || btn)) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => { reset(card); reset(btn); card = btn = null; };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
};

export default InteractiveDepth;
