import { Search, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import MethodChapter from "@/components/motion/MethodChapter";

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

  return <section className="relative z-[2] py-12 md:py-24" id="metodo">
    <div className="section-container">
      <div className="flex flex-wrap justify-between gap-4 border-b border-border pb-5 mb-10"><span className="type-label text-gold">Sistema KRYA 360°</span><span className="type-mono text-muted-foreground">Método / 03 etapas</span></div>
      <div className="method-layout">
        <div className="method-lead"><ScrollReveal variant="fade"><h2 className="type-display-xl">Da visão<br />à entrega.<br /><em className="font-editorial text-gold">Um time.<br />Todas as etapas.</em></h2><p className="type-body-lg text-muted-foreground mt-6 max-w-md">Três pilares que transformam sua ideia em resultado concreto.</p></ScrollReveal></div>
        <div>{steps.map(step => <MethodChapter key={step.number} step={step} />)}</div>
      </div>
      <div className="mt-12 pt-8 border-t border-border flex items-start gap-4"><ArrowRight className="h-5 w-5 shrink-0 text-gold" /><p className="type-body-lg text-foreground">O resultado? Você recebe tudo em um só lugar, com padrão, velocidade e consistência.</p></div>
    </div>
  </section>;
};

export default Mechanism;
