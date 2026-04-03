import { Button } from "@/components/ui/button";
import { Zap, Clock, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

const FinalCTA = () => {
  return (
    <section id="contato" className="py-12 sm:py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      {/* Animated background effects */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-primary/30 rounded-full"
          style={{ left: `${20 + i * 20}%`, top: `${30 + (i % 2) * 40}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
        />
      ))}

      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <span className="uppercase">
                <AnimatedText text="Quero transformar" animation="cyber" triggerOnScroll />
              </span>
              <br />
              <span className="text-primary">
                <AnimatedText text="minha ideia em lucro" animation="neon" triggerOnScroll delay={0.4} />
              </span>
            </h2>
            
            <motion.p 
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Pare de perder tempo e dinheiro com freelancers. Tenha sua estrutura profissional completa com a KRYA.
            </motion.p>

            {/* CTA Button with glow effect */}
            <motion.div 
              className="flex justify-center items-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="relative">
                {/* Pulsing ring behind button */}
                <motion.div 
                  className="absolute -inset-3 rounded-2xl border border-primary/30"
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Button variant="heroOutline" size="xl" className="animate-electric-border">
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black">Falar com</span>
                    <span className="text-sm font-medium">a equipe KRYA</span>
                  </span>
                </Button>
              </a>
            </motion.div>

            {/* Animated trust badges */}
            <motion.div 
              className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {[
                { icon: Zap, label: "Entrega rápida" },
                { icon: Shield, label: "Garantia de qualidade" },
                { icon: Clock, label: "Resposta em 24h" },
              ].map((badge, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + index * 0.15 }}
                >
                  <badge.icon className="w-4 h-4 text-primary icon-breathe" />
                  <span>{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalCTA;
