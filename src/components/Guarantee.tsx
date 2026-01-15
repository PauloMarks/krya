import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const Guarantee = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[200px]" />
      
      <div className="section-container relative z-10">
        <ScrollReveal variant="scale">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8 glow-primary border border-primary/20">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>

            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Garantia
            </span>
            
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Garantia KRYA
              <span className="text-primary"> de Qualidade</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              Se a entrega não parecer nível "empresa grande", você exige ajustes até ficar impecável.
            </p>
            
            <p className="text-2xl font-heading font-bold text-primary text-glow">
              Simples assim.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Guarantee;