import { useEffect, useRef } from "react";

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const isPausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const scale = isMobile ? 0.5 : 1;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };

    resizeCanvas();

    const matrixChars = "アイウエオカキクケコ0123456789";
    const chars = matrixChars.split("");

    const fontSize = 14;
    const maxColumns = isMobile ? 12 : 40;
    const columns = Math.min(Math.floor(window.innerWidth / fontSize), maxColumns);
    const fps = isMobile ? 6 : 12;

    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    let lastTime = 0;
    const frameInterval = 1000 / fps;

    // Intersection Observer — pause when offscreen
    const observer = new IntersectionObserver(
      ([entry]) => { isPausedRef.current = !entry.isIntersecting; },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const draw = (timestamp: number) => {
      animationRef.current = requestAnimationFrame(draw);

      if (isPausedRef.current) return;

      const delta = timestamp - lastTime;
      if (delta < frameInterval) return;
      lastTime = timestamp - (delta % frameInterval);

      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.fillStyle = "rgba(10, 20, 12, 0.08)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * (w / columns);
        const y = drops[i] * fontSize;

        ctx.fillStyle = `rgba(34, 100, 50, 0.2)`;
        ctx.fillText(char, x, y);

        if (y > h && Math.random() > 0.99) {
          drops[i] = 0;
        }
        drops[i] += 0.5;
      }
    };

    ctx.fillStyle = "rgba(10, 20, 12, 1)";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    animationRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      observer.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-40"
      style={{ zIndex: 0 }}
    />
  );
};

export default MatrixBackground;
