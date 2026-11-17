import { Lightbulb, Target, Rocket } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { motion } from "framer-motion";

const Story = () => {
  return (
    <section className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />
      <div className="absolute bottom-0 left-0 right-0 neon-line-animated" style={{ animationDelay: '1.5s' }} />
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-16 items-center">
          <ScrollReveal variant="slideLeft">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Nossa História
            </span>
            <h2 className="type-display-xl mb-6 sm:mb-8">
              Todo empreendedor
              <span className="text-gradient"> já passou por isso.</span>
            </h2>
            
            <div className="space-y-4 sm:space-y-6 text-sm sm:text-lg text-muted-foreground">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Uma ideia na cabeça, muita vontade… mas nenhum time técnico confiável para transformar a visão em realidade.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <span className="text-foreground font-semibold">A KRYA nasceu exatamente dessa dor:</span> Empreendedores com potencial, sufocados por mão de obra ruim e projetos travados.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Hoje, fazemos o oposto: Transformamos ideias em plataformas, páginas e vídeos profissionais — com velocidade, clareza e qualidade.
              </motion.p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slideRight" delay={0.2}>
            <motion.div 
              className="relative py-8 sm:py-10 border-t border-gold/30"
              transition={{ duration: 0.3 }}
            >
              <span className="type-label text-gold block mb-4">A Big Idea</span>
              <h3 className="type-h2 mb-6">"Infraestrutura Profissional<span className="text-gradient"> Instantânea."</span></h3>
              <p className="type-body text-muted-foreground mb-8">Não vendemos serviços isolados. Vendemos a capacidade de turbinar seu negócio com tudo que ele precisa para crescer, de forma integrada, rápida e sem depender de dezenas de freelancers diferentes.</p>
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-4" staggerDelay={.04}>
                {[{ icon: Lightbulb, label: "Ideias" }, { icon: Target, label: "Estratégia" }, { icon: Rocket, label: "Execução" }].map(item => <StaggerItem key={item.label} variant="scale"><div className="border-t border-border py-4"><item.icon className="w-6 h-6 text-primary mb-3" /><span className="text-sm font-medium">{item.label}</span></div></StaggerItem>)}
              </StaggerContainer>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Story;
