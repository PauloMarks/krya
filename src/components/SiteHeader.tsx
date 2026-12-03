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

const whatsapp = "https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas.";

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
    <>
      <div className="site-header-spacer" aria-hidden="true" />
      <header className="site-header">
        <a className="site-announcement" href={whatsapp} target="_blank" rel="noopener noreferrer">
          <span>Seu sistema pronto em até 30 dias.</span>
          <span className="site-announcement-action">Comece seu projeto <ArrowUpRight /></span>
        </a>
        <div className="section-container site-nav">
          <Link to="/#hero" className="site-brand" aria-label="KRYA — início">
            <img src={kryaLogo} alt="" width={40} height={40} />
            <span>KRYA</span>
          </Link>
          <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
            {links.map(link => (
              <Button key={link.to} variant="ghost" asChild size="sm">
                <Link to={link.to} aria-current={location.pathname + location.hash === link.to ? "page" : undefined}>{link.label}</Link>
              </Button>
            ))}
          </nav>
          <Button asChild variant="mineral" size="sm" className="site-header-cta hidden gap-2 lg:inline-flex">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight /></a>
          </Button>
          <Button ref={trigger} variant="ghost" size="icon" className="site-menu-trigger lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Navegação móvel" className="mobile-menu section-container">
            {links.map((link, index) => (
              <Button key={link.to} asChild variant="ghost" className="h-16 w-full justify-between text-xl">
                <Link to={link.to}><span>{link.label}</span><span className="type-mono">0{index + 1}</span></Link>
              </Button>
            ))}
            <Button asChild className="my-4 w-full"><a href={whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight /></a></Button>
          </nav>
        )}
      </header>
    </>
  );
}
