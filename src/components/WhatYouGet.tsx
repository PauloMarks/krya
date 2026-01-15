import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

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
    <section className="py-24 sm:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 radiant-grid opacity-20" />
      
      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            O que você vai receber
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Tudo que seu negócio precisa
            <span className="text-primary"> em um só lugar.</span>
          </h2>
        </ScrollReveal>

        {/* Packages grid */}
        <StaggerContainer className="grid lg:grid-cols-3 gap-8" staggerDelay={0.15}>
          {packages.map((pkg, index) => (
            <StaggerItem key={index} variant="slideUp">
              <div
                className={`relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 h-full ${
                  pkg.featured
                    ? "glass border-primary/30 glow-primary"
                    : "glass border-border/50 hover:border-primary/20"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-lg shadow-primary/30">
                    Mais Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-heading text-xl font-semibold">{pkg.title}</h3>
                  <p className="text-primary font-heading text-2xl font-bold">{pkg.subtitle}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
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
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <ScrollReveal delay={0.4} className="text-center mt-12">
          <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer">
            <Button variant="hero" size="xl" className="group">
              Quero transformar minha ideia em lucro
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhatYouGet;