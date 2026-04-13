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

    const t1 = setTimeout(tryScroll, 100);
    const t2 = setTimeout(tryScroll, 300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname, hash]);

  return null;
};

export default HashScrollHandler;
