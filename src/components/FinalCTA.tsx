import { MessageCircle, ArrowRight, User } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";
import MagneticButton from "./MagneticButton";

const FinalCTA = () => {
  return (
    <section id="contato" className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      {/* Light rays radiating from center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <motion.div
            key={deg}
            className="absolute w-[1px] h-[300px] origin-bottom"
            style={{ transform: `rotate(${deg}deg)` }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-full h-full bg-gradient-to-t from-primary/20 to-transparent"
              animate={{ opacity: [0.1, 0.3, 0.1], scaleY: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, delay: deg * 0.01 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Pulsating energy waves */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
          animate={{
            width: [0, 800],
            height: [0, 800],
            opacity: [0.4, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: "easeOut",
          }}
        />
      ))}

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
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
              <MagneticButton>
                <a
                  href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RayBorder>
                    <motion.button
                      className="btn-rewind group flex flex-col items-center gap-1 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-primary text-primary-foreground font-heading font-bold text-base sm:text-lg shadow-lg shadow-primary/30 relative overflow-hidden w-full justify-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      <span className="flex items-center gap-3">
                        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                        <span className="btn-rewind-text" data-text="Sim, quero meu projeto agora">Sim, quero meu projeto agora</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="text-xs font-normal text-primary-foreground/70">Resposta em até 2 horas · Orçamento gratuito</span>
                    </motion.button>
                  </RayBorder>
                </a>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <a
                href="https://portfolio-paulomarks.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  className="btn-rewind group flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl border border-primary/30 bg-card/50 text-foreground font-heading font-semibold text-sm sm:text-base hover:bg-primary/10 transition-colors relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="btn-rewind-text" data-text="Meu Currículo">Meu Currículo</span>
                  <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </a>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalCTA;
