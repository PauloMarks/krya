import { Star, Quote } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marcos L.",
      role: "Dono de e-commerce",
      content: "Com a KRYA parei de perder dinheiro. Me entregaram loja, landing page e vídeo de anúncio em uma semana. Vendi mais em 10 dias do que nos 3 meses anteriores.",
      avatar: "M",
    },
    {
      name: "Ana Ribeiro",
      role: "Coach",
      content: "Meu site parecia amador. Hoje parece que sou uma empresa com 20 funcionários. Meus alunos elogiam direto.",
      avatar: "A",
    },
    {
      name: "Daniel M.",
      role: "Criador de apps",
      content: "Eu não conseguia tirar minha ideia do papel. A KRYA criou o PRD, o app, o site e o dashboard. Tudo funcionando.",
      avatar: "D",
    },
  ];

  return (
    <section className="py-20 sm:py-32 bg-background relative">
      <div className="absolute top-0 left-0 right-0 neon-line" />

      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Provas Sociais
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <AnimatedText text="O que nossos clientes" animation="matrix" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" dizem" animation="neon" triggerOnScroll delay={0.4} />
            </span>
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index} variant="blur">
              <div className="group p-8 rounded-3xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 h-full hover:glow-border">
                <Quote className="w-10 h-10 text-primary/30 mb-6" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-[0_0_15px_hsl(145_80%_42%/0.3)]">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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

export default Testimonials;
