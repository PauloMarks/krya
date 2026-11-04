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

    // Observe the parent: the hidden element's own clip-path makes it count as "not visible".
    const groups = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const els = groups.get(e.target) || [];
          els.forEach((el) => {
            el.setAttribute("data-ar-in", "");
            window.setTimeout(() => el.setAttribute("data-ar-done", ""), 1600);
          });
          groups.delete(e.target);
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    const watch = (el: HTMLElement) => {
      const host = el.parentElement || el;
      const list = groups.get(host);
      if (list) list.push(el);
      else {
        groups.set(host, [el]);
        io.observe(host);
      }
    };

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
      watch(el);
    };

    // Throttled scan (typewriter/counters mutate the DOM constantly).
    let raf = 0;
    let pending = false;
    const scan = () => {
      if (pending) return;
      pending = true;
      raf = window.setTimeout(() => {
        pending = false;
        document.querySelectorAll<HTMLElement>(SELECTOR).forEach(arm);
      }, 250);
    };

    // Let the page lay out before measuring.
    const t = window.setTimeout(scan, 120);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(t);
      window.clearTimeout(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
};

export default AutoReveal;
