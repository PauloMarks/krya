import { useEffect, useRef } from "react";

const StarfieldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 80 : 160;

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.7 + 0.15,
      speed: Math.random() * 0.12 + 0.01,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.015 + 0.003,
      // Some stars are white, some green
      isGreen: Math.random() > 0.4,
    }));

    const shootingStars: {
      x: number; y: number; length: number; speed: number;
      opacity: number; angle: number; life: number;
    }[] = [];

    let lastTime = 0;
    const fps = isMobile ? 20 : 30;
    const frameInterval = 1000 / fps;
    let paused = false;

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastTime = 0;
        animationRef.current = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const draw = (timestamp: number) => {
      if (paused) return;
      animationRef.current = requestAnimationFrame(draw);
      if (!lastTime) { lastTime = timestamp; return; }
      const delta = timestamp - lastTime;
      if (delta < frameInterval) return;
      lastTime = timestamp - (delta % frameInterval);

      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Draw stars
      for (const star of stars) {
        star.pulse += star.pulseSpeed;
        const a = star.opacity * (0.4 + 0.6 * Math.sin(star.pulse));

        if (star.isGreen) {
          // Green glow dot
          ctx.shadowColor = `rgba(34, 197, 94, ${a * 0.8})`;
          ctx.shadowBlur = star.size * 6;
          ctx.fillStyle = `rgba(34, 197, 94, ${a})`;
        } else {
          // White dot
          ctx.shadowColor = `rgba(255, 255, 255, ${a * 0.5})`;
          ctx.shadowBlur = star.size * 4;
          ctx.fillStyle = `rgba(220, 255, 230, ${a})`;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Reset shadow for performance
        ctx.shadowBlur = 0;

        // Slow drift upward
        star.y -= star.speed;
        // Gentle horizontal sway
        star.x += Math.sin(star.pulse * 0.5) * 0.05;

        if (star.y < -10) {
          star.y = h + 10;
          star.x = Math.random() * w;
        }
        if (star.x < -10) star.x = w + 10;
        if (star.x > w + 10) star.x = -10;
      }

      // Shooting stars (rare)
      if (shootingStars.length < 1 && Math.random() < 0.002) {
        shootingStars.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.3,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 5 + 4,
          opacity: 1,
          angle: Math.PI / 5 + (Math.random() - 0.5) * 0.2,
          life: 0,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.life++;
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity = Math.max(0, 1 - s.life / 50);

        if (s.opacity <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, `rgba(34, 197, 94, ${s.opacity * 0.5})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.shadowColor = `rgba(34, 197, 94, ${s.opacity})`;
        ctx.shadowBlur = 8;
        ctx.fillStyle = `rgba(200, 255, 220, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    animationRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default StarfieldBackground;
