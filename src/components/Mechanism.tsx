import { Search, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { CircuitLines, CornerBrackets, GlitchText } from "./TechEffects";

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

  return (
    <section className="py-20 sm:py-32 bg-background relative overflow-hidden">
      {/* Tech background */}
      <CircuitLines className="opacity-5" />
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block animate-flicker">
            O Mecanismo Único
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Sistema KRYA
            <GlitchText className="text-gradient text-glow"> 360°</GlitchText>
          </h2>
          <p className="text-lg text-muted-foreground">
            Três pilares que transformam sua ideia em resultado concreto.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="relative">
          {/* Connection line with animation */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -translate-y-1/2 animate-border-flow bg-[length:200%_100%]" />

          <StaggerContainer className="grid lg:grid-cols-3 gap-8" staggerDelay={0.15}>
            {steps.map((step, index) => (
              <StaggerItem key={index} variant="scale">
                <div className="relative group h-full">
                  {/* Card with tech effects */}
                  <div className="p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 h-full card-holographic relative">
                    <CornerBrackets className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Number badge with glow */}
                    <div className="absolute -top-4 left-8 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-sm font-bold animate-cyber-pulse">
                      {step.number}
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors group-hover:animate-neon-pulse">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>

                    <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-glow transition-all duration-300">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>

                  {/* Arrow between cards with glow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-secondary border border-primary/30 items-center justify-center -translate-y-1/2 z-10 animate-cyber-pulse">
                      <ArrowRight className="w-4 h-4 text-primary" />
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Result callout with tech effects */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 p-8 rounded-2xl bg-gradient-primary text-primary-foreground text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent)] animate-shimmer" />
            <p className="text-xl font-semibold relative z-10">
              O resultado? Você recebe tudo em um só lugar, com padrão, velocidade e consistência.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Mechanism;
