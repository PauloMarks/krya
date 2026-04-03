import kryaLogo from "@/assets/krya-logo.png";
import { MessageCircle, Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/servicesData";

const Footer = () => {
  const whatsappLink = "https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas.";

  return (
    <footer className="pt-12 sm:pt-16 pb-24 bg-card border-t border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/5 rounded-full blur-3xl"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8 mb-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.img
              src={kryaLogo}
              alt="KRYA"
              className="h-14 w-auto mb-4 drop-shadow-[0_0_15px_hsl(145_80%_42%/0.15)]"
              whileHover={{ scale: 1.05 }}
            />
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Agência de desenvolvimento web e sistemas digitais. Criamos sites, SaaS, apps, landing pages, lojas virtuais, chatbots e muito mais com qualidade profissional.
            </p>
            <p className="text-xs text-primary font-heading font-semibold">
              Apaixonados por criar e solucionar!
            </p>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-heading font-bold text-foreground text-sm uppercase tracking-wider mb-4">
              Nossos Serviços
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                "Landing Pages",
                "Sites Institucionais",
                "Inteligência Artificial",
                "Apps Mobile",
                "Lojas Virtuais",
                "SaaS (PRD)",
                "Dashboards",
                "Vídeos Promocionais",
              ].map((item, index) => (
                <li key={item}>
                  <a
                    href="#servicos"
                    className="hover:text-primary transition-colors flex items-center gap-1.5"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent("select-service", { detail: index }));
                      document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/50" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional */}
          <div>
            <h4 className="font-heading font-bold text-foreground text-sm uppercase tracking-wider mb-4">
              Institucional
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                { label: "Home", href: "#hero" },
                { label: "Serviços", href: "#servicos" },
                { label: "Portfólio", href: "/portfolio" },
                { label: "Contato", href: whatsappLink, external: true },
                { label: "Política de Privacidade", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/50" />
                    {item.label}
                    {item.external && <ExternalLink className="w-3 h-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-foreground text-sm uppercase tracking-wider mb-4">
              Atendimento
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-medium">
                    (61) 99308-6986
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>contato@krya.com.br</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Brasília - DF, Brasil</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Seg à Sex, 9h às 18h</span>
              </li>
            </ul>

            {/* WhatsApp button */}
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary font-semibold text-sm hover:bg-primary/20 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-4 h-4" />
              Falar no WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground/60 text-center sm:text-left">
              © {new Date().getFullYear()} KRYA — Agência de Desenvolvimento de Sistemas. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-primary/40"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground/40 font-heading">
                Apaixonados por criar e solucionar!
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
