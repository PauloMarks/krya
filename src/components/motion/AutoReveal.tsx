import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * AutoReveal — site-wide cinematic reveals without touching each component.
 * - Section titles (h2) open with a mask wipe.
 * - Large images unveil with a clip + zoom-out.
 * Uses data attributes + CSS individual transform properties (translate/scale),
 * so it composes with existing framer-motion transforms instead of fighting them.
 * Anything already on screen when the page loads is left untouched.
 */
const SELECTOR = "main h2, main [data-reveal], main img";

const AutoReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.setAttribute("data-ar-in", "");
          io.unobserve(el);
          window.setTimeout(() => el.setAttribute("data-ar-done", ""), 1400);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    const arm = (el: HTMLElement) => {
      if (el.dataset.ar || el.closest("#hero, [data-no-reveal], [aria-hidden='true'], nav, footer")) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // already visible: never hide it
      if (el.tagName === "IMG") {
        if (r.width < 120 || r.height < 90) return; // skip icons, avatars, logos
        el.dataset.ar = "img";
      } else {
        el.dataset.ar = "h";
      }
      io.observe(el);
    };

    let raf = 0;
    const scan = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.querySelectorAll<HTMLElement>(SELECTOR).forEach(arm);
      });
    };

    // Let the page lay out before measuring.
    const t = window.setTimeout(scan, 120);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
};

export default AutoReveal;
