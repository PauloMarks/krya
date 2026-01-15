import { Button } from "@/components/ui/button";
import { Zap, Clock, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CircuitLines, HexGrid, DataStream, GlitchText } from "./TechEffects";

const FinalCTA = () => {
  return (
    <section className="py-20 sm:py-32 bg-background relative overflow-hidden">
      {/* Tech backgrounds */}
      <CircuitLines className="opacity-10" />
      <HexGrid className="opacity-5" />
      <DataStream className="opacity-30" />
      
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/15 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scan-horizontal" style={{ animationDuration: '4s' }} />
      </div>

      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="uppercase">Quero transformar</span>
              <br />
              <GlitchText className="text-primary text-glow-intense">minha ideia em lucro</GlitchText>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Pare de perder tempo e dinheiro com freelancers. Tenha sua estrutura profissional completa com a KRYA.
            </p>

            {/* CTA Buttons with enhanced effects */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="hero" size="xl" className="w-full group animate-cyber-pulse">
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black">Quero transformar</span>
                    <span className="text-sm font-medium">minha ideia em lucro</span>
                  </span>
                </Button>
              </a>
              <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="heroOutline" size="xl" className="w-full border-glow hover:animate-cyber-pulse">
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black">Falar com</span>
                    <span className="text-sm font-medium">a equipe KRYA</span>
                  </span>
                </Button>
              </a>
            </div>

            {/* Trust badges with tech styling */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 group">
                <Zap className="w-4 h-4 text-primary group-hover:animate-neon-pulse" />
                <span>Entrega rápida</span>
              </div>
              <div className="flex items-center gap-2 group">
                <Shield className="w-4 h-4 text-primary group-hover:animate-neon-pulse" />
                <span>Garantia de qualidade</span>
              </div>
              <div className="flex items-center gap-2 group">
                <Clock className="w-4 h-4 text-primary group-hover:animate-neon-pulse" />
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
