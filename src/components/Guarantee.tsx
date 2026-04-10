import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { motion } from "framer-motion";

const Guarantee = () => {
  return (
    <section className="py-12 sm:py-20 md:py-32 bg-background/85 relative z-[2]">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <div className="section-container">
        <ScrollReveal variant="scale">
          <div className="max-w-3xl mx-auto text-center">
            {/* Animated shield icon */}
            <motion.div 
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-8 border border-primary/30 relative"
              animate={{ 
                boxShadow: [
                  "0 0 20px hsl(145 80% 42% / 0.2), inset 0 0 20px hsl(145 80% 42% / 0.05)",
                  "0 0 40px hsl(145 80% 42% / 0.4), inset 0 0 30px hsl(145 80% 42% / 0.1)",
                  "0 0 20px hsl(145 80% 42% / 0.2), inset 0 0 20px hsl(145 80% 42% / 0.05)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {/* Orbiting dot */}
              <motion.div
                className="absolute w-2 h-2 bg-primary rounded-full"
                animate={{ 
                  rotate: 360,
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ 
                  transformOrigin: "0 0",
                  top: "50%",
                  left: "50%",
                  marginTop: -4,
                  marginLeft: 44,
                }}
              />
              <ShieldCheck className="w-12 h-12 text-primary icon-breathe" />
            </motion.div>

            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Garantia
            </span>
            
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
              Garantia KRYA
              <span className="text-gradient"> de Qualidade</span>
            </h2>
            
            <motion.p 
              className="text-xl text-muted-foreground mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              Se a entrega não parecer nível "empresa grande", você exige ajustes até ficar impecável.
            </motion.p>
            
            <motion.p 
              className="text-2xl font-heading font-bold text-shimmer"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2, type: "spring" }}
            >
              Simples assim.
            </motion.p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Guarantee;
