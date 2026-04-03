import { MessageCircle, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";

const FinalCTA = () => {
  return (
    <section id="contato" className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Ficou com alguma dúvida?
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <AnimatedText text="Conversa com" animation="cyber" triggerOnScroll />
              <span className="text-gradient">
                <AnimatedText text=" a gente!" animation="neon" triggerOnScroll delay={0.3} />
              </span>
            </h2>

            <motion.p
              className="text-base sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Clique no botão abaixo para falar conosco!{" "}
              <span className="text-foreground font-medium">
                Nossa equipe de especialistas vai te ajudar a encontrar a melhor solução para você.
              </span>
            </motion.p>

            <motion.div
              className="flex justify-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a
                href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
                target="_blank"
                rel="noopener noreferrer"
              >
                <RayBorder>
                  <motion.button
                    className="group flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-primary text-primary-foreground font-heading font-bold text-base sm:text-lg shadow-lg shadow-primary/30 relative overflow-hidden w-full justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    animate={{
                      boxShadow: [
                        "0 10px 30px hsl(145 80% 42% / 0.3)",
                        "0 10px 50px hsl(145 80% 42% / 0.5)",
                        "0 10px 30px hsl(145 80% 42% / 0.3)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    Falar Conosco
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </RayBorder>
              </a>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalCTA;
