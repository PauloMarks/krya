import { X, Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";

const Transformation = () => {
  const before = [
    "Você perde tempo explicando mil vezes para freelancer",
    "Você aceita trabalho meia-boca",
    "Você parece amador",
    "Você perde cliente por falta de estrutura",
  ];

  const after = [
    "Sua empresa parece grande",
    "Sua marca inspira confiança",
    "Suas páginas convertem mais",
    "Seus vídeos vendem por você",
    "Seus sistemas funcionam e escalam",
  ];

  return (
    <section className="py-20 sm:py-32 bg-gradient-hero relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line" />
      <div className="absolute bottom-0 left-0 right-0 neon-line" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Transformação Prometida
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <AnimatedText text="De frustrado para" animation="glitch" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" focado no lucro." animation="neon" triggerOnScroll delay={0.4} />
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <ScrollReveal variant="slideLeft" delay={0.1}>
            <div className="p-8 rounded-3xl bg-destructive/5 border border-destructive/20 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="font-heading text-xl font-semibold">Sem a KRYA</h3>
              </div>
              <ul className="space-y-4">
                {before.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slideRight" delay={0.2}>
            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/30 glow-border-intense h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shadow-[0_0_15px_hsl(145_80%_42%/0.3)]">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold">Com a KRYA</h3>
              </div>
              <ul className="space-y-4">
                {after.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.4}>
          <p className="text-center text-xl text-muted-foreground mt-12 max-w-2xl mx-auto">
            <span className="text-foreground font-semibold">Você fica livre para focar no lucro.</span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Transformation;
