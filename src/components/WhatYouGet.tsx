import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";

const WhatYouGet = () => {
  const packages = [
    {
      title: "Presença Digital Profissional",
      subtitle: "Completa",
      items: [
        "Página de vendas persuasiva",
        "Site institucional sólido",
        "Página de captura estratégica",
        "Vídeos promocionais para anúncios",
        "Locução profissional",
      ],
    },
    {
      title: "Desenvolvimentos",
      subtitle: "de Alto Impacto",
      featured: true,
      items: [
        "SaaS completo (PRD + arquitetura)",
        "Aplicativos mobile",
        "Lojas virtuais otimizadas",
        "Marketplaces",
        "Chatbots inteligentes",
        "Dashboards analíticos",
      ],
    },
    {
      title: "Processo",
      subtitle: "Sem Dor de Cabeça",
      items: [
        "Você fala a ideia",
        "A KRYA transforma em produto",
        "Você começa a vender",
      ],
      simple: true,
    },
  ];

  return (
    <section className="py-12 sm:py-20 md:py-32 bg-background/85 relative z-[2] particle-dots">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O que você vai receber
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="Tudo que seu negócio precisa" animation="cyber" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" em um só lugar." animation="neon" triggerOnScroll delay={0.5} />
            </span>
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid lg:grid-cols-3 gap-8" staggerDelay={0.15}>
          {packages.map((pkg, index) => (
            <StaggerItem key={index} variant={index === 1 ? "zoomBlur" : "flipUp"}>
              <motion.div
                className={`relative px-8 pb-8 pt-14 rounded-3xl border h-full card-holographic ${
                  pkg.featured
                    ? "bg-gradient-card border-primary/40 glow-border-intense"
                    : "bg-card border-border hover:border-primary/20 transition-all"
                }`}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
              >
                {pkg.featured && (
                  <motion.div 
                    className="absolute top-4 left-1/2 z-20 flex min-h-8 max-w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-full bg-primary px-4 py-2 text-center text-xs font-semibold leading-none text-primary-foreground shadow-lg shadow-primary/25"
                    animate={{ 
                      boxShadow: [
                        "0 0 10px hsl(152  76%  50% / 0.3)",
                        "0 0 25px hsl(152  76%  50% / 0.6)",
                        "0 0 10px hsl(152  76%  50% / 0.3)",
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Mais Popular
                  </motion.div>
                )}

                <div className="mb-6">
                  <h3 className="font-heading text-xl font-semibold">{pkg.title}</h3>
                  <p className="text-gradient font-heading text-2xl font-bold">{pkg.subtitle}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.items.map((item, itemIndex) => (
                    <motion.li 
                      key={itemIndex} 
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + itemIndex * 0.08 }}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        pkg.simple ? "bg-primary/20" : "bg-primary/10"
                      }`}>
                        {pkg.simple ? (
                          <span className="text-primary text-xs font-bold">{itemIndex + 1}</span>
                        ) : (
                          <Check className="w-3 h-3 text-primary" />
                        )}
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.4} className="text-center mt-12">
          <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer">
            <RayBorder>
              <Button variant="hero3d" size="xl" className="group w-full">
                Quero transformar minha ideia em lucro
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </RayBorder>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhatYouGet;
