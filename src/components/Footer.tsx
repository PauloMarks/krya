import kryaLogo from "@/assets/krya-logo.png";
import { MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-card border-t border-primary/20 relative overflow-hidden mb-16">
      {/* Neon line */}
      <div className="absolute top-0 left-0 right-0 neon-line" />
      
      <div className="section-container">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <img 
            src={kryaLogo} 
            alt="KRYA" 
            className="h-16 w-auto transition-transform duration-300 hover:scale-110 cursor-pointer drop-shadow-[0_0_15px_hsl(145_80%_42%/0.15)]"
          />

          {/* Description */}
          <p className="text-sm text-muted-foreground text-center max-w-md">
            Agência de desenvolvimento web focada em resultados e design premium.
          </p>

          {/* Navigation dots */}
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-primary/40" />
          </div>

          {/* Navigation links */}
          {/* WhatsApp */}
          <a
            href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            (61) 99308-6986
          </a>

          {/* Navigation links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a 
              href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Contato
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacidade
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground/60 text-center">
            © {new Date().getFullYear()} KRYA Agência de Desenvolvimento de Sistemas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
