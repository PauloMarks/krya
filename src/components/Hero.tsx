import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUpRight, Check, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import StudioParallax from "@/components/motion/StudioParallax";
import { easing, duration } from "@/lib/motion";
import AnimatedText from "@/components/AnimatedText";

const services = ["SaaS", "sites", "landing pages", "apps", "marketplaces", "dashboards", "sistemas web", "análise de sistemas", "vídeo", "locução", "chatbot"];
const whatsapp = "https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas.";

export default function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay = 0) => ({
    initial: reduce ? false as const : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: duration.base, delay, ease: easing.out },
  });

  return (
    <section id="hero" className="master-hero">
      <StudioParallax />
      <div className="section-container master-hero-content" data-parallax-layer="foreground">
        <motion.div {...enter()} className="hero-overline">
          <span className="hox-hero-badge">
            <Sparkles aria-hidden="true" />
            <span>Design + engenharia</span>
            <b><i className="status-light" /> Projetos com IA</b>
          </span>
        </motion.div>

        <h1 className="hero-title" aria-label="Seu sistema pronto em até 30 dias.">
          <span className="hero-title-line"><AnimatedText text="Seu sistema pronto" animation="cyber" /></span>
          <span className="hero-title-accent"><AnimatedText text="em até 30 dias." animation="scan" delay={.1} /></span>
        </h1>

        <motion.p {...enter(.18)} className="hero-intro">
          Sem dor de cabeça. Sem surpresas. Tecnologia, design e estratégia para transformar sua ideia em um produto digital profissional.
        </motion.p>

        <motion.div {...enter(.26)} className="hero-actions">
          <Button variant="mineral" size="xl" asChild>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-cta="primary">Sim, quero começar <ArrowUpRight /></a>
          </Button>
          <Button variant="heroOutline" size="xl" asChild>
            <Link to="/portfolio" data-cta="secondary">Ver cases entregues <ArrowUpRight /></Link>
          </Button>
        </motion.div>

        <motion.div {...enter(.3)} className="hero-microcopy">
          {["Sem compromisso", "Resposta em até 2h", "Orçamento gratuito"].map(item => (
            <span key={item}><Check aria-hidden="true" />{item}</span>
          ))}
        </motion.div>

        <motion.div {...enter(.34)} className="hero-social">
          <div className="flex gap-1" aria-hidden="true">
            {[0, 1, 2, 3, 4].map(i => (
              <motion.span key={i} initial={reduce ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: .3, delay: .35 + i * .04, ease: easing.out }}>
                <Star />
              </motion.span>
            ))}
          </div>
          <span className="type-caption">5.0 · 50+ clientes · 100+ sistemas entregues</span>
        </motion.div>
      </div>

      <div className="hero-footline section-container">
        <div className="hero-service-list">
          <span className="type-label">Tecnologia. Design. Estratégia.</span>
          <p><span>Especialistas em </span>{services.map((service, i) => <span key={service} className="hero-service-name">{service}{i < services.length - 1 ? ", " : "."}</span>)}</p>
          <p>Qualidade de empresa grande, mesmo começando pequeno.</p>
        </div>
        <Button asChild variant="ghost" size="sm"><Link to="/#servicos">Nossos serviços <ArrowDown /></Link></Button>
      </div>
    </section>
  );
}
