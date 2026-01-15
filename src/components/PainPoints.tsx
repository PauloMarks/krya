import { AlertTriangle, Clock, DollarSign, Users } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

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
    <section className="py-24 sm:py-32 relative">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-destructive/5 rounded-full blur-[150px]" />
      
      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O diagnóstico da dor
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            A verdade: você perde dinheiro
            <span className="text-primary"> porque não tem estrutura.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sem site profissional, sem página de venda convincente, sem vídeo chamativo, sem sistema funcionando.
          </p>
        </ScrollReveal>

        {/* Pain cards */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((pain, index) => (
            <StaggerItem key={index}>
              <div className="group p-6 rounded-2xl glass hover:border-destructive/30 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 group-hover:scale-110 transition-all duration-300">
                  <pain.icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{pain.title}</h3>
                <p className="text-muted-foreground text-sm">{pain.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Competitor callout */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 p-8 rounded-2xl glass border-primary/20 text-center">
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