import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";
import Typewriter from "./Typewriter";

const Hero = () => {
  const typewriterTexts = [
    "A KRYA constrói tudo",
    "Sistemas sob medida",
    "Apps que funcionam",
    "Sites que convertem",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Particles */}
      <ParticlesBackground />

      {/* Futuristic background effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Rotating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
        
        {/* Cyber circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full animate-rotate-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-primary/5 rounded-full animate-rotate-slow" style={{ animationDuration: '30s' }} />

        {/* Scan line effect */}
        <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan opacity-30" />
        
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/30" />
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary/30" />
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary/30" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/30" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Hexagon pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 20V40L30 55L5 40V20L30 5Z' fill='none' stroke='%2322d3ee' stroke-width='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 section-container text-center py-20">
        {/* KRYA Logo with futuristic effects */}
        <div className="mb-12 animate-fade-up">
          <div className="relative inline-block">
            {/* Glow background */}
            <div className="absolute inset-0 blur-3xl bg-primary/30 scale-150" />
            
            {/* Main KRYA text */}
            <h1 className="relative font-heading text-7xl sm:text-8xl md:text-9xl font-bold text-glow-intense">
              <span className="text-gradient animate-flicker">KRYA</span>
            </h1>
            
            {/* Subtitle */}
            <div className="relative mt-2 flex items-center justify-center gap-2">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary" />
              <span className="text-xs sm:text-sm tracking-[0.3em] text-primary uppercase font-medium">
                Agência de Desenvolvimento
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary" />
            </div>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-primary/30 mb-8 animate-fade-up animate-cyber-pulse" style={{ animationDelay: '0.1s' }}>
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </div>

        {/* Main headline with typewriter */}
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Pare de depender de freelancers.
          <br />
          <span className="text-gradient text-glow">
            <Typewriter texts={typewriterTexts} speed={60} deleteSpeed={30} delayBetween={2500} />
          </span>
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
              Quero minha estrutura agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <Button variant="heroOutline" size="xl">
            Ver nossos serviços
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {[
            { value: "100+", label: "Projetos entregues" },
            { value: "50+", label: "Clientes satisfeitos" },
            { value: "12", label: "Tipos de serviços" },
            { value: "24h", label: "Resposta rápida" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-2xl sm:text-3xl font-bold text-gradient text-glow group-hover:text-glow-intense transition-all">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2 animate-cyber-pulse">
          <div className="w-1.5 h-2.5 bg-primary rounded-full" />
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default Hero;
