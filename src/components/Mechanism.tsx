import { Search, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

const Mechanism = () => {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Diagnóstico Inteligente",
      description: "Entendemos seu projeto com precisão, identificando objetivos, público e necessidades reais.",
    },
    {
      icon: Users2,
      number: "02",
      title: "Execução Multidisciplinar",
      description: "Um time único entrega todas as áreas: desenvolvimento, design, vídeo, texto, locução.",
    },
    {
      icon: CheckCircle2,
      number: "03",
      title: "Entrega Profissional",
      description: "Tudo validado, otimizado e pronto para colocar dinheiro no seu bolso.",
    },
  ];

  return (
    <section className="py-12 sm:py-20 md:py-32 bg-background/85 relative z-[2] particle-dots">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O Mecanismo Único
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="Sistema KRYA" animation="glitch" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" 360°" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Três pilares que transformam sua ideia em resultado concreto.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Animated connection line */}
          <motion.div 
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="h-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            {/* Traveling light dot */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_hsl(152_76%_50%)]"
              animate={{ left: ["-5%", "105%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
            />
          </motion.div>

          <StaggerContainer className="grid lg:grid-cols-3 gap-8" staggerDelay={0.15}>
            {steps.map((step, index) => (
              <StaggerItem key={index} variant="flipUp">
                <motion.div 
                  className="relative group h-full"
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-8 pb-8 pt-14 rounded-2xl bg-gradient-card border border-border hover:border-primary/40 transition-all duration-300 h-full card-holographic hover:glow-border hover:shadow-[0_0_40px_hsl(152_76%_50%/0.12),0_8px_32px_rgba(0,0,0,0.4)]">
                    {/* Animated number badge */}
                    <motion.div 
                      className="absolute top-4 left-8 z-20 flex min-h-8 items-center justify-center whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-bold leading-none text-primary-foreground shadow-lg shadow-primary/25"
                      animate={{ 
                        boxShadow: [
                          "0 0 10px hsl(152  76%  50% / 0.3)",
                          "0 0 25px hsl(152  76%  50% / 0.6)",
                          "0 0 10px hsl(152  76%  50% / 0.3)",
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {step.number}
                    </motion.div>

                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors border border-primary/10">
                      <step.icon className="w-7 h-7 text-primary icon-breathe" />
                    </div>

                    <h3 className="font-heading text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>

                  {index < steps.length - 1 && (
                    <motion.div 
                      className="hidden lg:flex absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-card border border-primary/30 items-center justify-center -translate-y-1/2 z-10"
                      animate={{ 
                        boxShadow: [
                          "0 0 5px hsl(152  76%  50% / 0.2)",
                          "0 0 15px hsl(152  76%  50% / 0.5)",
                          "0 0 5px hsl(152  76%  50% / 0.2)",
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="w-4 h-4 text-primary" />
                    </motion.div>
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <ScrollReveal delay={0.4}>
          <motion.div 
            className="mt-8 sm:mt-16 p-4 sm:p-8 rounded-2xl bg-primary text-primary-foreground text-center relative overflow-hidden"
            animate={{ 
              boxShadow: [
                "0 0 30px hsl(152  76%  50% / 0.3)",
                "0 0 60px hsl(152  76%  50% / 0.5)",
                "0 0 30px hsl(152  76%  50% / 0.3)",
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {/* Shimmer overlay */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            <p className="text-xl font-semibold relative z-10">
              O resultado? Você recebe tudo em um só lugar, com padrão, velocidade e consistência.
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Mechanism;
