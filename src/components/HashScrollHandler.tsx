import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HashScrollHandler = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const id = hash.replace("#", "");
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    if (tryScroll()) return;

    const timers = [100, 300, 600, 1000, 1500].map((ms) =>
      setTimeout(tryScroll, ms)
    );

    return () => timers.forEach(clearTimeout);
  }, [pathname, hash]);

  return null;
};

export default HashScrollHandler;
