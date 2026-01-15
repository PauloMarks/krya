import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import MatrixBackground from "./MatrixBackground";
import kryaLogo from "@/assets/krya-logo.png";
import { GlitchText, CircuitLines, DataStream, CornerBrackets } from "./TechEffects";

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a190f]">
      {/* Matrix Rain Effect */}
      <MatrixBackground />

      {/* Circuit Lines Background */}
      <CircuitLines className="opacity-10" />

      {/* Data Stream Effect */}
      <DataStream className="opacity-40" />

      {/* Subtle background effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft gradient orbs with animation */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-hologram" />
      </div>

      {/* Tech grid pattern overlay */}
      <div className="absolute inset-0 tech-grid" />

      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scan-horizontal" />
      </div>

      <div className="relative z-10 section-container text-center py-20 overflow-hidden">
        {/* KRYA Logo with enhanced effects */}
        <div className="mb-8 animate-fade-up">
          <div className="relative inline-block animate-float">
            {/* Logo glow effect */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-neon-pulse" />
            <img 
              src={kryaLogo} 
              alt="KRYA - Soluções de publicidade com IA" 
              className="h-40 sm:h-52 md:h-64 w-auto mx-auto relative z-10 animate-hologram"
            />
          </div>
        </div>

        {/* Badge with neon effect */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-primary/30 mb-8 animate-fade-up border-glow" style={{ animationDelay: '0.1s' }}>
          <Zap className="w-4 h-4 text-primary animate-neon-pulse" />
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </div>

        {/* Main headline with glitch effect */}
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Pare de depender de freelancers.
          <br />
          <GlitchText className="text-primary text-glow">A KRYA constrói tudo</GlitchText>
          <br />
          que seu negócio precisa.
        </h2>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Você agora tem uma agência que entrega SaaS, sites, landing pages, apps, marketplace, vídeos, locução, chatbot e dashboards com qualidade de empresa grande — mesmo que você esteja começando pequeno.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer">
            <Button variant="hero" size="xl" className="group">
              <span className="flex flex-col items-center leading-tight">
                <span className="uppercase font-black">Quero transformar</span>
                <span className="text-sm font-medium">minha ideia em lucro</span>
              </span>
            </Button>
          </a>
          <a href="#servicos">
            <Button variant="heroOutline" size="xl">
              <span className="flex flex-col items-center leading-tight">
                <span className="uppercase font-black">Ver nossos</span>
                <span className="text-sm font-medium">serviços</span>
              </span>
            </Button>
          </a>
        </div>

        {/* Portfolio Button - Pulsing */}
        <div className="mt-6 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <a href="/portfolio">
            <Button 
              variant="outline" 
              size="lg" 
              className="animate-pulse-glow border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
            >
              <span className="uppercase font-bold">Ver Portfolio</span>
            </Button>
          </a>
        </div>

        {/* Trust indicators with tech styling */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {[
            { value: "100+", label: "Projetos entregues" },
            { value: "50+", label: "Clientes satisfeitos" },
            { value: "12", label: "Tipos de serviços" },
            { value: "24h", label: "Resposta rápida" },
          ].map((stat, index) => (
            <div key={index} className="text-center group relative p-4 rounded-xl border border-transparent hover:border-primary/30 transition-all duration-300">
              <CornerBrackets className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="text-2xl sm:text-3xl font-bold text-primary text-glow">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator with glow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2 animate-cyber-pulse">
          <div className="w-1.5 h-2.5 bg-primary rounded-full" />
        </div>
      </div>

      {/* Bottom gradient line with animation */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-border-flow bg-[length:200%_100%]" />
    </section>
  );
};

export default Hero;
