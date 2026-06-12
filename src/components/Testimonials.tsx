import { Star, Quote } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import marcosImg from "@/assets/testimonial-marcos.jpg";
import anaImg from "@/assets/testimonial-ana.jpg";
import danielImg from "@/assets/testimonial-daniel.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marcos L.",
      role: "Dono de e-commerce",
      content: "Com a KRYA parei de perder dinheiro. Me entregaram loja, landing page e vídeo de anúncio em uma semana. Vendeu R$47k em 10 dias após a entrega — antes faturava R$3k/mês.",
      result: "R$47k em 10 dias",
      photo: marcosImg,
    },
    {
      name: "Ana Ribeiro",
      role: "Coach",
      content: "Meu site parecia amador. Hoje parece que sou uma empresa com 20 funcionários. Triplicou o número de alunos em 60 dias com o novo site.",
      result: "3x mais alunos em 60 dias",
      photo: anaImg,
    },
    {
      name: "Daniel M.",
      role: "Criador de apps",
      content: "Eu não conseguia tirar minha ideia do papel. A KRYA criou o PRD, o app, o site e o dashboard. App lançado em 21 dias, 500+ downloads no primeiro mês.",
      result: "500+ downloads em 30 dias",
      photo: danielImg,
    },
  ];

  return (
    <section className="py-12 sm:py-20 md:py-32 bg-background/85 relative z-[2] scan-line-overlay">
      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Provas Sociais
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="O que nossos clientes" animation="matrix" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" dizem" animation="neon" triggerOnScroll delay={0.4} />
            </span>
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index} variant="zoomBlur">
              <TiltCard>
                <motion.div 
                  className="group p-5 sm:p-8 rounded-3xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 h-full card-holographic hover:shadow-[0_0_40px_hsl(217_91%_60%/0.12),0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileInView={{ rotate: [0, -5, 0] }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.2 }}
                  >
                    <Quote className="w-10 h-10 text-primary/30 mb-6" />
                  </motion.div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 300 }}
                      >
                        <Star className="w-4 h-4 fill-primary text-primary" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 shrink-0"
                      animate={{ 
                        boxShadow: [
                          "0 0 10px hsl(217  91%  60% / 0.3)",
                          "0 0 20px hsl(217  91%  60% / 0.5)",
                          "0 0 10px hsl(217  91%  60% / 0.3)",
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    >
                      <img 
                        src={testimonial.photo} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        width={512}
                        height={512}
                      />
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs font-semibold text-primary mt-1">📈 {testimonial.result}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Testimonials;
