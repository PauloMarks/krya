import { Lightbulb, Target, Rocket } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { motion } from "framer-motion";

const Story = () => {
  return (
    <section className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />
      <div className="absolute bottom-0 left-0 right-0 neon-line-animated" style={{ animationDelay: '1.5s' }} />
      
      {/* Animated background blobs */}
      <motion.div 
        className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated corner accents */}
      <motion.div 
        className="absolute top-4 left-4 w-16 h-[1px] bg-gradient-to-r from-primary/50 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <motion.div 
        className="absolute top-4 left-4 w-[1px] h-16 bg-gradient-to-b from-primary/50 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <motion.div 
        className="absolute bottom-4 right-4 w-16 h-[1px] bg-gradient-to-l from-primary/50 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />
      <motion.div 
        className="absolute bottom-4 right-4 w-[1px] h-16 bg-gradient-to-t from-primary/50 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-16 items-center">
          <ScrollReveal variant="slideLeft">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Nossa História
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-6 sm:mb-8">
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
              className="relative p-8 sm:p-10 rounded-3xl bg-gradient-card border border-primary/30 glow-border-intense card-holographic"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 bg-primary/15 rounded-full blur-2xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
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
                    <motion.div 
                      className="text-center p-4 rounded-xl bg-secondary/50 border border-primary/10"
                      whileHover={{ y: -4, borderColor: "hsl(217  91%  60% / 0.4)" }}
                    >
                      <item.icon className="w-6 h-6 text-primary mx-auto mb-2 icon-breathe" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Story;
