import { Code2, Palette, Search, Target } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import AnimatedText from "@/components/AnimatedText";

const team = [
  {
    name: "Paulo Marks",
    role: "Desenvolvedor",
    description:
      "Arquiteta sistemas web rápidos e escaláveis. Especialista em React, TypeScript e integrações que entregam produtos sólidos e prontos para crescer.",
    Icon: Code2,
    accent: "from-primary/30 to-primary/5",
  },
  {
    name: "Felipe Marques",
    role: "Head de Design",
    description:
      "Transforma ideias em interfaces memoráveis. Lidera a identidade visual com foco em UX, branding e experiências que convertem.",
    Icon: Palette,
    accent: "from-orange-400/30 to-orange-400/5",
  },
  {
    name: "Fida Mary",
    role: "Especialista em SEO",
    description:
      "Coloca seu negócio no topo do Google. Domina SEO técnico, conteúdo estratégico e otimizações que geram tráfego orgânico qualificado.",
    Icon: Search,
    accent: "from-primary/30 to-primary/5",
  },
  {
    name: "Erick Fonseca",
    role: "Especialista em Tráfego Pago",
    description:
      "Cria campanhas de alta performance no Google e Meta Ads. Foca em ROI, segmentação precisa e escala previsível de leads.",
    Icon: Target,
    accent: "from-orange-400/30 to-orange-400/5",
  },
];

const Team = () => {
  return (
    <section
      id="equipe"
      className="relative py-12 md:py-24 px-4 overflow-hidden"
      aria-labelledby="equipe-title"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal variant="blur" className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Quem está por trás
            </span>
          </div>
          <h2
            id="equipe-title"
            className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4"
          >
            <AnimatedText text="Conheça nossa equipe" animation="cyber" triggerOnScroll />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Especialistas que unem tecnologia, design e estratégia para entregar resultados reais para o seu negócio.
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
          staggerDelay={0.08}
        >
          {team.map((member) => {
            const Icon = member.Icon;
            return (
              <StaggerItem key={member.name} variant="slideUp">
                <TiltCard className="h-full">
                  <SpotlightCard className="h-full rounded-2xl border border-primary/20 bg-background/85 backdrop-blur-sm p-6 group transition-colors hover:border-primary/50">
                    <div
                      className={`relative w-16 h-16 rounded-xl bg-gradient-to-br ${member.accent} border border-primary/30 flex items-center justify-center mb-5 group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] transition-shadow`}
                    >
                      <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary animate-pulse" />
                    </div>

                    <h3 className="font-heading font-bold text-lg text-foreground leading-tight mb-1">
                      {member.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-primary/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">
                        Krya • Core Team
                      </span>
                      <div className="flex gap-1">
                        <span className="w-1 h-1 rounded-full bg-primary/60" />
                        <span className="w-1 h-1 rounded-full bg-primary/40" />
                        <span className="w-1 h-1 rounded-full bg-primary/20" />
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Team;
