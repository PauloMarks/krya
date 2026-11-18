import { useEffect, useRef } from "react";

/** Decorative ambient field: preserves the last frame while the reader scrolls. */
export default function StarfieldBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let width = 0, height = 0, frame = 0, last = 0, resume = 0;
    let scrolling = false;
    let visible = true;
    const colors = ["--primary", "--gold", "--foreground"].map(name => `hsl(${getComputedStyle(document.documentElement).getPropertyValue(name).trim()})`);
    const stars = Array.from({ length: touch ? 40 : 88 }, (_, index) => ({
      x: Math.random(), y: Math.random(), size: .5 + Math.random() * 1.1,
      alpha: .15 + Math.random() * .45, phase: Math.random() * Math.PI * 2, color: colors[index % colors.length],
    }));
    const paint = (time: number, animated: boolean) => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        context.globalAlpha = star.alpha * (animated ? .65 + .35 * Math.sin(time / 2000 + star.phase) : 1);
        context.fillStyle = star.color;
        context.beginPath();
        context.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };
    const draw = (time: number) => {
      frame = 0;
      if (document.hidden || !visible || scrolling || reduced.matches) return;
      if (time - last >= (touch ? 80 : 50)) { paint(time, true); last = time; }
      frame = requestAnimationFrame(draw);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const start = () => {
      stop();
      if (reduced.matches) { paint(0, false); return; }
      if (!document.hidden && visible && !scrolling) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, touch ? 1 : 1.25);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint(0, false);
    };
    const scroll = () => {
      scrolling = true; stop(); clearTimeout(resume);
      resume = window.setTimeout(() => { scrolling = false; start(); }, 140);
    };
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false; start();
    });
    observer.observe(canvas);
    resize(); start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      stop(); clearTimeout(resume); observer.disconnect();
      window.removeEventListener("resize", resize); window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", start); reduced.removeEventListener("change", start);
    };
  }, []);
  return <canvas ref={ref} className="ambient-starfield fixed inset-0 w-full h-full pointer-events-none z-[1]" aria-hidden="true" />;
}
