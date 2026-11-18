import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import kryaLogo from "@/assets/krya-logo.png";

const links = [
  { label: "Início", to: "/#hero" },
  { label: "Serviços", to: "/#servicos" },
  { label: "Portfólio", to: "/portfolio" },
  { label: "Equipe", to: "/#equipe" },
];

export default function SiteHeader() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);

  return (
    <><div className="h-20" aria-hidden="true" /><header className="site-header">
      <div className="section-container flex h-20 items-center justify-between gap-4 pr-24 sm:pr-28">
        <Link to="/#hero" className="flex shrink-0 items-center gap-3" aria-label="KRYA — início">
          <img src={kryaLogo} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <span className="font-body text-lg font-bold text-foreground">KRYA</span>
        </Link>
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {links.map(link => <Button key={link.to} variant="ghost" asChild size="sm"><Link to={link.to} aria-current={location.pathname + location.hash === link.to ? "page" : undefined}>{link.label}</Link></Button>)}
        </nav>
        <Button asChild variant="mineral" size="sm" className="hidden gap-2 lg:inline-flex"><a href="https://wa.me/5561993086986" target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight /></a></Button>
        <Button ref={trigger} variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-menu" aria-label="Navegação móvel" className="mobile-menu section-container">
        {links.map((link, index) => <Button key={link.to} asChild variant="ghost" className="h-16 w-full justify-between text-xl"><Link to={link.to}><span>{link.label}</span><span className="type-mono text-gold">0{index + 1}</span></Link></Button>)}
        <Button asChild className="my-4 w-full"><a href="https://wa.me/5561993086986" target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight /></a></Button>
      </nav>}
    </header></>
  );
}