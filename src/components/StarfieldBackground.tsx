import { useEffect, useRef } from "react";

const GREEN: [number, number, number] = [34, 197, 94];
const ORANGE: [number, number, number] = [249, 115, 22];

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
      const h = document.documentElement.scrollHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 100 : 200;

    const stars = Array.from({ length: starCount }, () => {
      const isGreen = Math.random() < 0.6;
      const color = isGreen ? GREEN : ORANGE;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * document.documentElement.scrollHeight,
        size: Math.random() * 1.8 + 0.4,
        opacity: Math.random() * 0.7 + 0.15,
        speed: Math.random() * 0.15 + 0.02,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.015 + 0.003,
        color,
      };
    });

    const shootingStars: {
      x: number; y: number; length: number; speed: number;
      opacity: number; angle: number; life: number;
      color: [number, number, number];
    }[] = [];

    let lastTime = 0;
    const fps = isMobile ? 20 : 30;
    const frameInterval = 1000 / fps;

    const draw = (timestamp: number) => {
      animationRef.current = requestAnimationFrame(draw);
      const delta = timestamp - lastTime;
      if (delta < frameInterval) return;
      lastTime = timestamp - (delta % frameInterval);

      const w = window.innerWidth;
      const h = document.documentElement.scrollHeight;

      ctx.clearRect(0, 0, w, h);

      const scrollY = window.scrollY;
      const viewTop = scrollY - 50;
      const viewBottom = scrollY + window.innerHeight + 50;

      for (const star of stars) {
        if (star.y < viewTop || star.y > viewBottom) {
          star.y -= star.speed;
          if (star.y < -10) {
            star.y = h + 10;
            star.x = Math.random() * w;
          }
          continue;
        }

        star.pulse += star.pulseSpeed;
        const a = star.opacity * (0.4 + 0.6 * Math.sin(star.pulse));
        const [r, g, b] = star.color;

        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${a * 0.8})`;
        ctx.shadowBlur = star.size * 6;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        star.y -= star.speed;
        star.x += Math.sin(star.pulse * 0.5) * 0.05;

        if (star.y < -10) {
          star.y = h + 10;
          star.x = Math.random() * w;
        }
        if (star.x < -10) star.x = w + 10;
        if (star.x > w + 10) star.x = -10;
      }

      // Shooting stars
      if (shootingStars.length < 2 && Math.random() < 0.003) {
        const isGreen = Math.random() < 0.6;
        shootingStars.push({
          x: Math.random() * w * 0.8,
          y: scrollY + Math.random() * window.innerHeight * 0.4,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 5 + 4,
          opacity: 1,
          angle: Math.PI / 5 + (Math.random() - 0.5) * 0.2,
          life: 0,
          color: isGreen ? GREEN : ORANGE,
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

        const [r, g, b] = s.color;
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${s.opacity * 0.5})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${s.opacity})`;
        ctx.shadowBlur = 8;
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    animationRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("resize", resize);
      resizeObserver.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default StarfieldBackground;
