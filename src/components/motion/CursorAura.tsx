import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, summary, label";

/**
 * CursorAura — soft light + trailing ring that follow the mouse.
 * Keeps the native cursor. Only on fine pointers and when motion is allowed.
 */
const CursorAura = () => {
  const [enabled, setEnabled] = useState(false);
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduce);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let ax = tx, ay = ty, rx = tx, ry = ty;
    let hovering = false;
    let pressed = false;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      hovering = !!(e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!visible) {
        visible = true;
        ax = rx = tx;
        ay = ry = ty;
        auraRef.current?.style.setProperty("opacity", "1");
        ringRef.current?.style.setProperty("opacity", "1");
      }
    };
    const onLeave = () => {
      visible = false;
      auraRef.current?.style.setProperty("opacity", "0");
      ringRef.current?.style.setProperty("opacity", "0");
    };
    const onDown = () => (pressed = true);
    const onUp = () => (pressed = false);

    const tick = () => {
      ax += (tx - ax) * 0.08;
      ay += (ty - ay) * 0.08;
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      const s = pressed ? 0.7 : hovering ? 1.9 : 1;
      if (auraRef.current) auraRef.current.style.transform = `translate3d(${ax - 300}px, ${ay - 300}px, 0)`;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0) scale(${s})`;
        ringRef.current.dataset.hover = hovering ? "1" : "0";
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      <div ref={auraRef} className="cursor-aura" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
};

export default CursorAura;
