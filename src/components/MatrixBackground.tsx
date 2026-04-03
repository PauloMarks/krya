import { useEffect, useRef } from "react";

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    const matrixChars = "アイウエオカキクケコ0123456789";
    const chars = matrixChars.split("");

    const fontSize = 14;
    const isMobile = window.innerWidth < 768;
    const maxColumns = isMobile ? 20 : 40;
    const columns = Math.min(Math.floor(canvas.width / fontSize), maxColumns);
    const fps = isMobile ? 8 : 12;
    const interval = 1000 / fps;

    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    let lastTime = 0;
    const fps = 15; // Throttle to 15fps instead of 60
    const interval = 1000 / fps;

    const draw = (timestamp: number) => {
      animationRef.current = requestAnimationFrame(draw);

      const delta = timestamp - lastTime;
      if (delta < interval) return;
      lastTime = timestamp - (delta % interval);

      ctx.fillStyle = "rgba(10, 20, 12, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * (canvas.width / columns);
        const y = drops[i] * fontSize;

        ctx.fillStyle = `rgba(34, 100, 50, 0.2)`;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.99) {
          drops[i] = 0;
        }
        drops[i] += 0.5;
      }
    };

    ctx.fillStyle = "rgba(10, 20, 12, 1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    animationRef.current = requestAnimationFrame(draw);

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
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
