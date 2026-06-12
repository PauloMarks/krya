import { ShieldCheck, Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { motion } from "framer-motion";

const guaranteePoints = [
  "Revisões ilimitadas até aprovação final",
  "Suporte pós-entrega incluso",
  "Prazo garantido em contrato",
];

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
                  "0 0 20px hsl(217  91%  60% / 0.2), inset 0 0 20px hsl(217  91%  60% / 0.05)",
                  "0 0 40px hsl(217  91%  60% / 0.4), inset 0 0 30px hsl(217  91%  60% / 0.1)",
                  "0 0 20px hsl(217  91%  60% / 0.2), inset 0 0 20px hsl(217  91%  60% / 0.05)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <motion.div
                className="absolute w-2 h-2 bg-primary rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "0 0", top: "50%", left: "50%", marginTop: -4, marginLeft: 44 }}
              />
              <ShieldCheck className="w-12 h-12 text-primary icon-breathe" />
            </motion.div>

            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Garantia
            </span>
            
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
              Garantia KRYA
              <span className="text-gradient"> de Satisfação</span>
            </h2>
            
            <motion.p 
              className="text-lg sm:text-xl text-muted-foreground mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              Se não ficar 100% satisfeito com a entrega, ajustamos sem custo adicional até você aprovar.{" "}
              <span className="text-foreground font-semibold">Simples assim.</span>
            </motion.p>

            {/* Guarantee bullet points */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {guaranteePoints.map((point, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2 text-sm sm:text-base text-foreground"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>{point}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Guarantee;
