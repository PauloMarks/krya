import { AlertTriangle, Clock, DollarSign, Users } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";

const PainPoints = () => {
  const pains = [
    {
      icon: Users,
      title: "Freelancers atrasam e somem",
      description: "Você perde semanas esperando por trabalhos que nunca chegam como combinado.",
    },
    {
      icon: DollarSign,
      title: "Cobram caro, entregam mal",
      description: "Investe alto e recebe um trabalho meia-boca que envergonha seu negócio.",
    },
    {
      icon: Clock,
      title: "Tempo perdido explicando",
      description: "Gasta horas explicando sua ideia para quem não entende nada do seu mercado.",
    },
    {
      icon: AlertTriangle,
      title: "Parece amador",
      description: "Sem estrutura profissional, você perde clientes para concorrentes que parecem maiores.",
    },
  ];

  return (
    <section className="py-20 sm:py-32 bg-background relative">
      {/* Top neon line */}
      <div className="absolute top-0 left-0 right-0 neon-line" />

      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O diagnóstico da dor
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <AnimatedText text="A verdade: você perde dinheiro" animation="scan" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" porque não tem estrutura." animation="matrix" triggerOnScroll delay={0.5} />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sem site profissional, sem página de venda convincente, sem vídeo chamativo, sem sistema funcionando. E quando tenta resolver isso?
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((pain, index) => (
            <StaggerItem key={index}>
              <div className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 h-full hover:glow-border">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                  <pain.icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{pain.title}</h3>
                <p className="text-muted-foreground text-sm">{pain.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 p-8 rounded-2xl bg-secondary/50 border border-primary/20 text-center glow-border">
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              <span className="text-foreground font-semibold">Enquanto isso:</span> Seu concorrente investe pesado em profissionalismo digital — e ganha mais clientes simplesmente porque{" "}
              <span className="text-primary font-semibold">parece mais confiável.</span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PainPoints;
