import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import kryaLogo from "@/assets/krya-logo.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radiant background effects */}
      <div className="absolute inset-0">
        {/* Central glowing orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/8 blur-[200px]" />
        
        {/* Concentric rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-primary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-primary/8 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-primary/3" />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 radiant-grid opacity-50" />
      </div>

      <div className="relative z-10 section-container text-center py-20">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 mb-8 animate-fade-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </div>

        {/* KRYA Logo */}
        <div className="mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="relative inline-block">
            <img 
              src={kryaLogo} 
              alt="KRYA - Soluções de publicidade com IA" 
              className="h-32 sm:h-40 md:h-48 w-auto mx-auto drop-shadow-[0_0_30px_hsl(48_96%_53%_/_0.3)]"
            />
          </div>
        </div>

        {/* Main headline */}
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Pare de depender de freelancers.
          <br />
          <span className="text-primary text-glow">A KRYA constrói tudo</span>
          <br />
          que seu negócio precisa.
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Você agora tem uma agência que entrega SaaS, sites, landing pages, apps, marketplace, vídeos, locução, chatbot e dashboards com qualidade de empresa grande.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer">
            <Button variant="hero" size="xl" className="group">
              <Sparkles className="w-5 h-5 mr-2" />
              <span className="font-bold">Transformar minha ideia em lucro</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <a href="#servicos">
            <Button variant="heroOutline" size="xl">
              <span className="font-semibold">Ver serviços</span>
            </Button>
          </a>
        </div>

        {/* Portfolio link */}
        <div className="mt-6 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <a 
            href="/portfolio" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="underline-offset-4 group-hover:underline">Ver Portfolio</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.6s' }}>
          {[
            { value: "100+", label: "Projetos entregues" },
            { value: "50+", label: "Clientes satisfeitos" },
            { value: "12", label: "Tipos de serviços" },
            { value: "24h", label: "Resposta rápida" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl sm:text-4xl font-bold text-primary text-glow">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default Hero;