import { X, Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

const EnergyFlow = () => (
  <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full bg-primary"
        style={{ filter: "blur(1px)", boxShadow: "0 0 8px hsl(217  91%  60% / 0.8)" }}
        animate={{
          x: [-60, 60],
          opacity: [0, 1, 1, 0],
          scale: [0.5, 1.2, 1.2, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: i * 0.6,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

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
    <section className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      {/* Animated center glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Transformação Prometida
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="De frustrado para" animation="glitch" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" focado no lucro." animation="neon" triggerOnScroll delay={0.4} />
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto relative">
          <EnergyFlow />

          <ScrollReveal variant="slideLeft" delay={0.1}>
            <motion.div 
              className="p-8 rounded-3xl bg-destructive/5 border border-destructive/20 h-full relative overflow-hidden"
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px hsl(0 80% 50% / 0.12), 0 8px 32px rgba(0,0,0,0.4)" }}
            >
              {/* Red scan line */}
              <motion.div
                className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-destructive/30 to-transparent"
                animate={{ top: ["-2px", "100%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              />
              
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <X className="w-5 h-5 text-destructive" />
                </motion.div>
                <h3 className="font-heading text-xl font-semibold">Sem a KRYA</h3>
              </div>
              <ul className="space-y-4">
                {before.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <X className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal variant="slideRight" delay={0.2}>
            <motion.div 
              className="p-8 rounded-3xl bg-primary/5 border border-primary/30 glow-border-intense h-full relative overflow-hidden card-holographic"
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px hsl(217  91%  60% / 0.15), 0 8px 32px rgba(0,0,0,0.4)" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center"
                  animate={{ 
                    boxShadow: [
                      "0 0 10px hsl(217  91%  60% / 0.3)",
                      "0 0 25px hsl(217  91%  60% / 0.6)",
                      "0 0 10px hsl(217  91%  60% / 0.3)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Check className="w-5 h-5 text-primary" />
                </motion.div>
                <h3 className="font-heading text-xl font-semibold">Com a KRYA</h3>
              </div>
              <ul className="space-y-4">
                {after.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                    >
                      <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    </motion.div>
                    <span className="text-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.4}>
          <motion.p 
            className="text-center text-xl text-muted-foreground mt-12 max-w-2xl mx-auto"
            whileInView={{ scale: [0.95, 1] }}
            viewport={{ once: true }}
          >
            <span className="text-foreground font-semibold text-shimmer">Você fica livre para focar no lucro.</span>
          </motion.p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Transformation;
