import { Button } from "@/components/ui/button";
import { Zap, Clock, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";

const FinalCTA = () => {
  return (
    <section id="contato" className="py-20 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line" />

      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="uppercase">
                <AnimatedText text="Quero transformar" animation="cyber" triggerOnScroll />
              </span>
              <br />
              <span className="text-primary">
                <AnimatedText text="minha ideia em lucro" animation="neon" triggerOnScroll delay={0.4} />
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Pare de perder tempo e dinheiro com freelancers. Tenha sua estrutura profissional completa com a KRYA.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="hero3d" size="xl" className="w-full group">
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black">Quero transformar</span>
                    <span className="text-sm font-medium">minha ideia em lucro</span>
                  </span>
                </Button>
              </a>
              <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="heroOutline" size="xl" className="w-full">
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black">Falar com</span>
                    <span className="text-sm font-medium">a equipe KRYA</span>
                  </span>
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Entrega rápida</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Garantia de qualidade</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Resposta em 24h</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalCTA;
