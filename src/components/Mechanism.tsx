import { Search, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const Mechanism = () => {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Diagnóstico Inteligente",
      description: "Entendemos seu projeto com precisão, identificando objetivos, público e necessidades reais.",
    },
    {
      icon: Users2,
      number: "02",
      title: "Execução Multidisciplinar",
      description: "Um time único entrega todas as áreas: desenvolvimento, design, vídeo, texto, locução.",
    },
    {
      icon: CheckCircle2,
      number: "03",
      title: "Entrega Profissional",
      description: "Tudo validado, otimizado e pronto para colocar dinheiro no seu bolso.",
    },
  ];

  return <section className="relative z-[2] py-12 md:py-24" id="metodo"><div className="section-container"><ScrollReveal className="mb-10 md:mb-16"><div className="flex justify-between border-b border-border pb-5 mb-8"><span className="type-label text-gold">Sistema KRYA 360°</span><span className="type-mono text-muted-foreground">Método / 03 etapas</span></div><h2 className="type-display-xl">Da visão à entrega.<br /><em className="font-editorial text-gold">Um time. Todas as etapas.</em></h2><p className="type-body-lg text-muted-foreground mt-6">Três pilares que transformam sua ideia em resultado concreto.</p></ScrollReveal><StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={.04}>{steps.map(step => <StaggerItem key={step.number} variant="flipUp"><div className="border-t border-gold/30 pt-6 h-full"><div className="flex items-center justify-between mb-8"><span className="font-display text-5xl text-gold/70">{step.number}</span><step.icon className="w-6 h-6 text-primary" /></div><h3 className="type-h3 mb-4">{step.title}</h3><p className="type-body text-muted-foreground">{step.description}</p></div></StaggerItem>)}</StaggerContainer><div className="mt-12 pt-8 border-t border-border flex items-start gap-4"><ArrowRight className="h-5 w-5 shrink-0 text-gold" /><p className="type-body-lg text-foreground">O resultado? Você recebe tudo em um só lugar, com padrão, velocidade e consistência.</p></div></div></section>;
};

export default Mechanism;
