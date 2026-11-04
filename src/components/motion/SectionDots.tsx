import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { spring } from "@/lib/motion";

interface Item {
  el: HTMLElement;
  label: string;
}

/**
 * SectionDots — desktop side navigator that highlights the active section.
 * Reads every element marked with data-scene-label.
 */
const SectionDots = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene-label]"));
    const list = els.map((el) => ({ el, label: el.dataset.sceneLabel || "" })).filter((i) => i.label);
    setItems(list);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = list.findIndex((i) => i.el === e.target);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    list.forEach((i) => io.observe(i.el));
    return () => io.disconnect();
  }, []);

  if (!items.length) return null;

  return (
    <nav
      aria-label="Seções da página"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-[70] flex-col items-end gap-2.5"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => item.el.scrollIntoView({ behavior: "smooth", block: "start" })}
            aria-label={`Ir para ${item.label}`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex items-center justify-end h-4 pl-2 focus-visible:outline-none"
          >
            <span
              className={`pointer-events-none absolute right-6 whitespace-nowrap rounded-full border border-border/40 bg-background/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-300 ${
                isActive
                  ? "opacity-100 translate-x-0 text-foreground"
                  : "opacity-0 translate-x-2 text-muted-foreground group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
              }`}
            >
              {item.label}
            </span>
            <motion.span
              layout
              transition={spring.snappy}
              className={`block rounded-full ${
                isActive
                  ? "h-4 w-1.5 bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.8)]"
                  : "h-1.5 w-1.5 bg-foreground/30 group-hover:bg-foreground/70 group-focus-visible:ring-2 group-focus-visible:ring-ring"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};

export default SectionDots;
