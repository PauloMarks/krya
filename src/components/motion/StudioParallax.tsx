import { useEffect, useRef } from "react";
import studio from "@/assets/krya-phoenix-background.jpg.asset.json";
import project from "@/assets/portfolio/project-management.jpg";
import salon from "@/assets/portfolio/beauty-salon-2.jpg";
import { sceneOffsets } from "@/lib/parallax";

/** Local, bounded parallax: no React renders during scrolling and no work offscreen. */
export default function StudioParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const scene = host.parentElement;
    if (!scene) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerPreference = window.matchMedia("(pointer: coarse)");
    let visible = true;
    let frame = 0;
    let pointer = 0;
    let rect = scene.getBoundingClientRect();

    const update = () => {
      frame = 0;
      if (!visible) return;
      rect = scene.getBoundingClientRect();
      const progress = -rect.top / rect.height;
      for (const plane of sceneOffsets(progress, pointer, pointerPreference.matches, motionPreference.matches)) {
        scene.style.setProperty(`--${plane.name}-x`, `${plane.x}px`);
        scene.style.setProperty(`--${plane.name}-y`, `${plane.y}px`);
      }
    };
    const scroll = () => { if (!frame && visible && !motionPreference.matches) frame = requestAnimationFrame(update); };
    const move = (event: PointerEvent) => {
      if (pointerPreference.matches || motionPreference.matches) return;
      pointer = ((event.clientX - rect.left) / rect.width - .5) * 2;
      scroll();
    };
    const leave = () => { pointer = 0; scroll(); };
    const preference = () => { pointer = 0; update(); };
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible) scroll();
    });
    observer.observe(scene);
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll, { passive: true });
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
    motionPreference.addEventListener("change", preference);
    pointerPreference.addEventListener("change", preference);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", leave);
      motionPreference.removeEventListener("change", preference);
      pointerPreference.removeEventListener("change", preference);
    };
  }, []);

  return (
    <div ref={ref} className="studio-parallax" aria-hidden="true">
      <img src={studio.url} alt="" width={768} height={768} fetchPriority="high" className="studio-photo studio-photo-upload" data-parallax-layer="atmosphere" />
      <div className="studio-light" data-parallax-layer="light">
        <svg className="hox-flow-lines" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <g className="hox-flow-fan">
            {Array.from({ length: 18 }).map((_, i) => (
              <path key={i} d={`M ${-100 + i * 18} ${850 - i * 8} C 250 ${790 - i * 22}, 340 ${300 + i * 9}, 510 ${115 + i * 8}`} />
            ))}
            {Array.from({ length: 18 }).map((_, i) => (
              <path key={`r-${i}`} d={`M ${1540 - i * 18} ${850 - i * 8} C 1190 ${790 - i * 22}, 1100 ${300 + i * 9}, 930 ${115 + i * 8}`} />
            ))}
          </g>
          <g className="hox-flow-horizon">
            {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${610 + i * 20} C 420 ${560 + i * 13}, 990 ${490 + i * 18}, 1440 ${410 + i * 25}`} />)}
          </g>
          <path className="hox-flow-ribbon" d="M0 720 C 430 690, 980 505, 1440 405 L1440 515 C 920 570, 440 760, 0 790 Z" />
          <path className="hox-flow-signal" d="M0 720 C 430 690, 980 505, 1440 405" />
          <g className="hox-market-marks">
            <path d="M235 650v90m-7-58h14v28h-14z" />
            <path d="M525 625v105m-8-70h16v38h-16z" />
            <path d="M810 535v125m-9-80h18v48h-18z" />
            <path d="M1110 440v105m-7-68h14v32h-14z" />
            <path d="M1300 370v95m-7-60h14v30h-14z" />
          </g>
        </svg>
      </div>
      <div className="studio-shade" />
      <div className="studio-showcase" data-parallax-layer="showcase">
        <figure className="studio-project studio-project-main"><img src={project} alt="" width={800} height={500} /><figcaption>Gestão de projetos <span>01 / KRYA</span></figcaption></figure>
        <figure className="studio-project studio-project-secondary"><img src={salon} alt="" width={800} height={500} /><figcaption>Agendamento digital <span>02 / KRYA</span></figcaption></figure>
      </div>
      <div className="studio-objects" data-parallax-layer="objects">
        <span className="studio-prism studio-prism-one" />
        <span className="studio-prism studio-prism-two" />
        <span className="studio-coordinate">KRYA / 360°</span>
      </div>
    </div>
  );
}
