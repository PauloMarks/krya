import { Button } from "@/components/ui/button";
import { Zap, Clock, Shield, ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const FinalCTA = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Intense background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[200px]" />
        
        {/* Concentric rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-primary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/8" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/5" />
      </div>

      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Está pronto para transformar?</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="uppercase">Quero transformar</span>
              <br />
              <span className="text-primary text-glow">minha ideia em lucro</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Pare de perder tempo e dinheiro com freelancers. Tenha sua estrutura profissional completa com a KRYA.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="hero" size="xl" className="w-full group">
                  <Sparkles className="w-5 h-5 mr-2" />
                  <span className="font-bold">Transformar minha ideia</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="heroOutline" size="xl" className="w-full">
                  <span className="font-semibold">Falar com a equipe</span>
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