import { Star, Quote } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { HexGrid, CornerBrackets, GlitchText } from "./TechEffects";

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
    <section className="py-20 sm:py-32 bg-background relative overflow-hidden">
      {/* Tech background */}
      <HexGrid className="opacity-5" />
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block animate-flicker">
            Provas Sociais
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            O que nossos clientes
            <GlitchText className="text-gradient text-glow"> dizem</GlitchText>
          </h2>
        </ScrollReveal>

        {/* Testimonials grid with tech effects */}
        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index} variant="blur">
              <div className="group relative p-8 rounded-3xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 h-full card-holographic">
                <CornerBrackets className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <Quote className="w-10 h-10 text-primary/30 mb-6 group-hover:text-primary/50 transition-colors" />
                
                {/* Stars with glow */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary group-hover:animate-neon-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg animate-cyber-pulse">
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
