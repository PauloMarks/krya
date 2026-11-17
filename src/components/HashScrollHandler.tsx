import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const HashScrollHandler = () => {
  const { hash, pathname } = useLocation();
  const scrolledRef = useRef(false);

  useEffect(() => {
    scrolledRef.current = false;

    if (!hash) { window.scrollTo({ top: 0, behavior: "instant" }); return; }

    const id = hash.replace("#", "");
    const tryScroll = (smooth: boolean) => {
      if (scrolledRef.current) return true;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
        scrolledRef.current = true;
        return true;
      }
      return false;
    };

    // Immediate attempt (instant jump)
    if (tryScroll(false)) return;

    // Retries — first ones instant, later ones smooth
    const timers = [50, 150, 400, 800, 1200, 2000].map((ms) =>
      setTimeout(() => tryScroll(ms > 500), ms)
    );

    return () => timers.forEach(clearTimeout);
  }, [pathname, hash]);

  return null;
};

export default HashScrollHandler;
