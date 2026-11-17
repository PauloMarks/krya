import { useEffect, useRef } from "react";
import studio from "@/assets/krya-digital-studio.jpg";

/** Local, bounded parallax: no React renders during scrolling and no work offscreen. */
export default function StudioParallax() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const scene = host.parentElement;
    if (!scene) return;
    let visible = true;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!visible) return;
      const progress = Math.max(0, Math.min(1, -scene.getBoundingClientRect().top / scene.offsetHeight));
      host.style.setProperty("--scene-y", `${progress * 54}px`);
      host.style.setProperty("--light-y", `${progress * -22}px`);
    };
    const scroll = () => { if (!frame && visible) frame = requestAnimationFrame(update); };
    const move = (event: PointerEvent) => {
      const rect = scene.getBoundingClientRect();
      host.style.setProperty("--scene-x", `${((event.clientX - rect.left) / rect.width - .5) * 12}px`);
    };
    const leave = () => host.style.setProperty("--scene-x", "0px");
    const observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? false; if (visible) scroll(); });
    observer.observe(scene);
    window.addEventListener("scroll", scroll, { passive: true });
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("scroll", scroll); scene.removeEventListener("pointermove", move); scene.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={ref} className="studio-parallax" aria-hidden="true">
    <img src={studio} alt="" width={1920} height={1088} fetchPriority="high" className="studio-photo" />
    <div className="studio-light" />
    <div className="studio-shade" />
  </div>;
}