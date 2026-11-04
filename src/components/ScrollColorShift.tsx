import { useEffect } from "react";

/**
 * Oscila a cor primária entre azul bonito (topo) e vermelho bonito (fim)
 * conforme o usuário rola a página. Atualiza CSS vars usadas por todo o site.
 */
const ScrollColorShift = () => {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const root = document.documentElement;
    let ticking = false;
    let lastHue = -1;

    const apply = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      // Oscilação senoidal suave: azul → magenta → vermelho → magenta → azul
      const eased = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
      // Hue: 215 (azul) → 360 (vermelho)
      // Quantized in 5° steps: each colour update restyles the whole page,
      // so only apply when the step actually changes (keeps scrolling smooth).
      const hue = Math.round((215 + (360 - 215) * eased) / 5) * 5;
      if (hue === lastHue) {
        ticking = false;
        return;
      }
      lastHue = hue;
      // Também oscila levemente saturação/luminosidade para punch
      const sat = 82 + 6 * eased;
      const light = 62 + 2 * (1 - eased);

      const primary = `${hue.toFixed(1)} ${sat.toFixed(1)}% ${light.toFixed(1)}%`;
      const accent = `${hue.toFixed(1)} ${(sat - 8).toFixed(1)}% ${(light - 6).toFixed(1)}%`;
      const glow = `hsl(${hue.toFixed(1)} ${sat.toFixed(1)}% ${light.toFixed(1)}% / 0.35)`;
      const glowIntense = `hsl(${hue.toFixed(1)} ${sat.toFixed(1)}% ${light.toFixed(1)}% / 0.6)`;

      root.style.setProperty("--primary", primary);
      root.style.setProperty("--accent", accent);
      root.style.setProperty("--ring", primary);
      root.style.setProperty("--sidebar-primary", primary);
      root.style.setProperty("--sidebar-ring", primary);
      root.style.setProperty("--glow-primary", glow);
      root.style.setProperty("--glow-intense", glowIntense);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(apply);
      }
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.style.removeProperty("--primary");
      root.style.removeProperty("--accent");
      root.style.removeProperty("--ring");
      root.style.removeProperty("--sidebar-primary");
      root.style.removeProperty("--sidebar-ring");
      root.style.removeProperty("--glow-primary");
      root.style.removeProperty("--glow-intense");
    };
  }, []);

  return null;
};

export default ScrollColorShift;
