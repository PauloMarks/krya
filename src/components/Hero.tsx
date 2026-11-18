import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUpRight, Check, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import StudioParallax from "@/components/motion/StudioParallax";
import { easing, duration } from "@/lib/motion";
import AnimatedText from "@/components/AnimatedText";

const services = ["SaaS", "sites", "landing pages", "apps", "marketplaces", "dashboards", "sistemas web", "análise de sistemas", "vídeo", "locução", "chatbot"];
const whatsapp = "https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas.";

export default function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay = 0) => ({ initial: reduce ? false as const : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: duration.base, delay, ease: easing.out } });
  return <section id="hero" className="master-hero">
    <StudioParallax />
    <div className="section-container master-hero-content" data-parallax-layer="foreground">
      <motion.div {...enter()} className="hero-overline"><span className="type-mono text-muted-foreground">DESIGN + ENGENHARIA</span><span className="status-light" /><span className="type-label text-mineral">Sistemas sob medida com IA</span></motion.div>
      <h1 className="master-wordmark" aria-label="KRYA">
        {"KRYA".split("").map((letter, i) => <span className="wordmark-mask" key={i}><motion.span initial={reduce ? false : { y: "105%", rotateX: 35 }} animate={{ y: 0, rotateX: 0 }} transition={{ duration: .45, delay: i * .04, ease: easing.out }}>{letter}</motion.span></span>)}
      </h1>
      <motion.p {...enter(.12)} className="hero-promise"><AnimatedText text="Seu sistema pronto" animation="cyber" /><br className="hidden sm:block" /> em <em><AnimatedText text="até 30 dias." animation="scan" delay={.1} /></em></motion.p>
      <motion.p {...enter(.18)} className="type-body-lg text-muted-foreground mt-4">Sem dor de cabeça. Sem surpresas.</motion.p>
      <motion.div {...enter(.26)} className="hero-actions">
        <Button variant="mineral" size="xl" asChild><a href={whatsapp} target="_blank" rel="noopener noreferrer" data-cta="primary">Sim, quero começar <ArrowUpRight /></a></Button>
        <Button variant="heroOutline" size="xl" asChild><Link to="/portfolio" data-cta="secondary">Ver cases entregues <ArrowUpRight /></Link></Button>
      </motion.div>
      <motion.div {...enter(.3)} className="hero-microcopy">{["Sem compromisso", "Resposta em até 2h", "Orçamento gratuito"].map(item => <span key={item}><Check className="h-3 w-3 text-gold" />{item}</span>)}</motion.div>
      <motion.div {...enter(.32)} className="hero-social">
        <div className="flex gap-1" aria-hidden="true">{[0,1,2,3,4].map(i => <motion.span key={i} initial={reduce ? false : { scale: 0, rotate: -270 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: .35, delay: .35 + i * .06, ease: easing.out }}><Star className="h-5 w-5 fill-star text-star" /></motion.span>)}</div>
        <span className="type-caption">5.0 · 50+ clientes · 100+ sistemas entregues</span>
      </motion.div>
    </div>
    <div className="hero-footline section-container"><div className="hero-service-list"><span className="type-label text-mineral block mb-3">Tecnologia. Design. Estratégia.</span><span className="text-muted-foreground">Especialistas em </span>{services.map((service, i) => <span key={service} className={i % 2 === 0 ? "text-mineral" : "text-primary"}>{service}{i < services.length - 1 ? <span className="text-muted-foreground">, </span> : "."}</span>)}<span className="block mt-2 text-muted-foreground">Qualidade de empresa grande, mesmo começando pequeno.</span></div><Button asChild variant="ghost" size="sm"><Link to="/#servicos">Nossos serviços <ArrowDown /></Link></Button></div>
  </section>;
}
