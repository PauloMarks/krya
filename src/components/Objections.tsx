import { HelpCircle, DollarSign, Lightbulb, ThumbsUp, Clock } from "lucide-react";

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
    <section className="py-20 sm:py-32 bg-gradient-hero">
      <div className="section-container">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Quebra de Objeções
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Suas dúvidas,
            <span className="text-gradient"> resolvidas.</span>
          </h2>
        </div>

        {/* Objections grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {objections.map((objection, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300"
            >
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Objections;
