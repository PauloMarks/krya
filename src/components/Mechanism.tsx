import { Search, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";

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
    <section className="py-20 sm:py-32 bg-background relative">
      <div className="section-container">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O Mecanismo Único
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <AnimatedText text="Sistema KRYA" animation="glitch" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" 360°" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Três pilares que transformam sua ideia em resultado concreto.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />

          <StaggerContainer className="grid lg:grid-cols-3 gap-8" staggerDelay={0.15}>
            {steps.map((step, index) => (
              <StaggerItem key={index} variant="scale">
                <div className="relative group h-full">
                  {/* Card */}
                  <div className="p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 h-full">
                    {/* Number badge */}
                    <div className="absolute -top-4 left-8 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-sm font-bold">
                      {step.number}
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>

                    <h3 className="font-heading text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>

                  {/* Arrow between cards */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-secondary border border-border items-center justify-center -translate-y-1/2 z-10">
                      <ArrowRight className="w-4 h-4 text-primary" />
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Result callout */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 p-8 rounded-2xl bg-gradient-primary text-primary-foreground text-center">
            <p className="text-xl font-semibold">
              O resultado? Você recebe tudo em um só lugar, com padrão, velocidade e consistência.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Mechanism;
