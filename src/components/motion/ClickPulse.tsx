import { useEffect, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], summary, label";

interface Pulse {
  id: number;
  x: number;
  y: number;
}

/**
 * ClickPulse — expanding light ring wherever a link or button is pressed.
 * Rendered in its own overlay, so it never touches the buttons themselves.
 * Works with touch too (instant tap feedback on mobile).
 */
const ClickPulse = () => {
  const [pulses, setPulses] = useState<Pulse[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest?.(INTERACTIVE)) return;
      const p = { id: ++id, x: e.clientX, y: e.clientY };
      setPulses((list) => [...list.slice(-4), p]);
      window.setTimeout(() => setPulses((list) => list.filter((i) => i.id !== p.id)), 400);
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85] overflow-hidden">
      {pulses.map((p) => (
        <span key={p.id} className="click-pulse" style={{ left: p.x, top: p.y }} />
      ))}
    </div>
  );
};

export default ClickPulse;
