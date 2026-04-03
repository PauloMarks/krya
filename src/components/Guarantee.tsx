import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const Guarantee = () => {
  return (
    <section className="py-20 sm:py-32 bg-background relative">
      <div className="absolute top-0 left-0 right-0 neon-line" />

      <div className="section-container">
        <ScrollReveal variant="scale">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8 glow-border-intense border border-primary/30">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>

            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Garantia
            </span>
            
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Garantia KRYA
              <span className="text-gradient"> de Qualidade</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              Se a entrega não parecer nível "empresa grande", você exige ajustes até ficar impecável.
            </p>
            
            <p className="text-2xl font-heading font-bold text-gradient text-glow">
              Simples assim.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Guarantee;
