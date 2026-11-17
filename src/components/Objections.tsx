import { DollarSign, Lightbulb, ThumbsUp, Clock } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";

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
    <section className="py-12 sm:py-20 md:py-24 bg-gradient-hero relative z-[2] particle-dots">
      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Quebra de Objeções
          </span>
          <h2 className="type-display-xl mb-4 sm:mb-6">
            <AnimatedText text="Suas dúvidas," animation="cyber" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" resolvidas." animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto" staggerDelay={0.1}>
          {objections.map((objection, index) => (
            <StaggerItem key={index} variant={index % 2 === 0 ? "flipUp" : "slideUpFar"}>
              <div className="h-full">
                <motion.div 
                  className="p-6 rounded-lg bg-card/50 border border-border transition-all duration-300 h-full border-trace"
                >
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/10"
                      transition={{ duration: 0.5 }}
                    >
                      <objection.icon className="w-5 h-5 text-primary " />
                    </motion.div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg mb-2">{objection.question}</h3>
                      <p className="text-muted-foreground">{objection.answer}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Objections;
