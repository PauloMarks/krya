import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import AnimatedText from "@/components/AnimatedText";
import pauloPhoto from "@/assets/team/paulo-marks.png";
import felipePhoto from "@/assets/team/felipe-marques.png";
import fidaPhoto from "@/assets/team/fida-mary.png";
import erickPhoto from "@/assets/team/erick-fonseca.png";

const team = [
  {
    name: "Paulo Marks",
    role: "Desenvolvedor",
    description:
      "Arquiteta sistemas web rápidos, escaláveis e prontos para crescer. Especialista em React, TypeScript, Next.js e Tailwind CSS, com PWA habilitado via vite-plugin-pwa e dados persistidos no Supabase.",
    stack: ["TypeScript", "React", "Next.js", "Tailwind", "Supabase", "PWA"],
    featured: true,
    photo: pauloPhoto,
  },
  {
    name: "Felipe Marques",
    role: "Head de Design",
    description:
      "Transforma ideias em interfaces memoráveis. Lidera a identidade visual com foco em UX, branding e experiências que convertem.",
    photo: felipePhoto,
  },
  {
    name: "Fida Mary",
    role: "Especialista em SEO",
    description:
      "Coloca seu negócio no topo do Google. Domina SEO técnico, conteúdo estratégico e otimizações que geram tráfego orgânico qualificado.",
    photo: fidaPhoto,
  },
  {
    name: "Erick Fonseca",
    role: "Especialista em Tráfego Pago",
    description:
      "Cria campanhas de alta performance no Google e Meta Ads. Foca em ROI, segmentação precisa e escala previsível de leads.",
    photo: erickPhoto,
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
          {team.map((member) => (
            <StaggerItem key={member.name} variant="slideUp">
              <TiltCard className="h-full">
                <SpotlightCard
                  className={`glass-premium spec-sweep luxe-hover h-full rounded-2xl group flex flex-col ${
                    member.featured
                      ? "ring-1 ring-primary/40 shadow-[0_0_40px_hsl(var(--primary)/0.12)]"
                      : ""
                  }`}
                >
                  {/* Photo */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl bg-gradient-to-b from-primary/10 to-background">
                    <img
                      src={member.photo}
                      alt={`${member.name} - ${member.role}`}
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />
                    {/* Scan line accent */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <span className="text-xs font-mono uppercase tracking-widest text-primary px-2 py-1 rounded bg-background/70 border border-primary/30 backdrop-blur-sm">
                        {member.role}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-lg text-foreground leading-tight mb-1">
                      {member.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {member.description}
                    </p>

                    {member.stack && member.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {member.stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-primary/10 text-primary border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-primary/10 flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground/60">
                        Krya • Core Team
                      </span>
                      <div className="flex gap-1">
                        <span className="w-1 h-1 rounded-full bg-primary/60" />
                        <span className="w-1 h-1 rounded-full bg-primary/40" />
                        <span className="w-1 h-1 rounded-full bg-primary/20" />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Team;
