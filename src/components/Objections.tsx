import { DollarSign, Lightbulb, ThumbsUp, Clock } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const Objections = () => {
  const objections = [
    {
      icon: DollarSign,
      question: "Mas é caro?",
      answer: "Caro é perder cliente por não ter estrutura. O investimento na KRYA volta em forma de vendas.",
    },
    {
      icon: Lightbulb,
      question: "Eu não entendo nada de tecnologia.",
      answer: "Não precisa. É só explicar sua ideia de forma simples. Nós traduzimos para o digital.",
    },
    {
      icon: ThumbsUp,
      question: "E se eu não gostar do resultado?",
      answer: "Você aprova tudo antes de publicar.",
    },
    {
      icon: Clock,
      question: "Leva muito tempo?",
      answer: "A KRYA trabalha com velocidade profissional. Projetos ágeis, entregas rápidas.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 relative">
      {/* Grid background */}
      <div className="absolute inset-0 radiant-grid opacity-20" />
      
      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Quebra de Objeções
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Suas dúvidas,
            <span className="text-primary"> resolvidas.</span>
          </h2>
        </ScrollReveal>

        {/* Objections grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto" staggerDelay={0.1}>
          {objections.map((objection, index) => (
            <StaggerItem key={index} variant="slideUp">
              <div className="p-6 rounded-2xl glass border-border/50 hover:border-primary/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <objection.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2">{objection.question}</h3>
                    <p className="text-muted-foreground">{objection.answer}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Objections;