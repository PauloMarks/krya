import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";

export default function MethodChapter({ step }: { step: { number: string; icon: LucideIcon; title: string; description: string } }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const observer = new IntersectionObserver(entries => {
      host.dataset.chapterActive = entries[0]?.isIntersecting ? "true" : "false";
    }, { threshold: .3, rootMargin: "0px 0px -12% 0px" });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  const Icon = step.icon;
  return <article ref={ref} className="method-chapter">
    <div className="chapter-track" aria-hidden="true"><span /></div>
    <div className="chapter-index"><span>{step.number}</span><Icon className="h-6 w-6 text-gold" /></div>
    <div className="chapter-copy"><h3 className="type-h3">{step.title}</h3><p className="type-body text-muted-foreground mt-4">{step.description}</p></div>
  </article>;
}