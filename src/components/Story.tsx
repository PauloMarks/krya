import { Lightbulb, Target, Rocket } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const Story = () => {
  return (
    <section className="py-20 sm:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Neon lines */}
      <div className="absolute top-0 left-0 right-0 neon-line" />
      <div className="absolute bottom-0 left-0 right-0 neon-line" />
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      {/* Corner accents */}
      <div className="absolute top-4 left-4 w-16 h-[1px] bg-gradient-to-r from-primary/50 to-transparent" />
      <div className="absolute top-4 left-4 w-[1px] h-16 bg-gradient-to-b from-primary/50 to-transparent" />
      <div className="absolute bottom-4 right-4 w-16 h-[1px] bg-gradient-to-l from-primary/50 to-transparent" />
      <div className="absolute bottom-4 right-4 w-[1px] h-16 bg-gradient-to-t from-primary/50 to-transparent" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal variant="slideLeft">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Nossa História
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
              Todo empreendedor
              <span className="text-gradient"> já passou por isso.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Uma ideia na cabeça, muita vontade… mas nenhum time técnico confiável para transformar a visão em realidade.
              </p>
              <p>
                <span className="text-foreground font-semibold">A KRYA nasceu exatamente dessa dor:</span> Empreendedores com potencial, sufocados por mão de obra ruim e projetos travados.
              </p>
              <p>
                Hoje, fazemos o oposto: Transformamos ideias em plataformas, páginas e vídeos profissionais — com velocidade, clareza e qualidade.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slideRight" delay={0.2}>
            <div className="relative p-8 sm:p-10 rounded-3xl bg-gradient-card border border-primary/30 glow-border-intense">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/15 rounded-full blur-2xl" />
              
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                A Big Idea
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-6">
                "Infraestrutura Profissional
                <span className="text-gradient"> Instantânea."</span>
              </h3>
              <p className="text-muted-foreground mb-8">
                Não vendemos serviços isolados. Vendemos a capacidade de turbinar seu negócio com tudo que ele precisa para crescer, de forma integrada, rápida e sem depender de dezenas de freelancers diferentes.
              </p>

              <StaggerContainer className="grid grid-cols-3 gap-4" staggerDelay={0.15}>
                {[
                  { icon: Lightbulb, label: "Ideias" },
                  { icon: Target, label: "Estratégia" },
                  { icon: Rocket, label: "Execução" },
                ].map((item, index) => (
                  <StaggerItem key={index} variant="scale">
                    <div className="text-center p-4 rounded-xl bg-secondary/50 border border-primary/10">
                      <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Story;
