import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import MatrixBackground from "./MatrixBackground";

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a190f]">
      {/* Matrix Rain Effect */}
      <MatrixBackground />

      {/* Subtle background effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.015)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 section-container text-center py-20 overflow-hidden">
        {/* KRYA Logo with floating effect */}
        <div className="mb-12 animate-fade-up">
          <div className="relative inline-block animate-float">
            {/* Main KRYA text - WHITE */}
            <h1 className="relative font-heading text-7xl sm:text-8xl md:text-9xl font-bold text-foreground">
              KRYA
            </h1>
            
            {/* Subtitle */}
            <div className="relative mt-2 flex items-center justify-center gap-2">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <span className="text-xs sm:text-sm tracking-[0.3em] text-primary/80 uppercase font-medium">
                Agência de Desenvolvimento
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-border mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <Zap className="w-4 h-4 text-primary/80" />
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </div>

        {/* Main headline - STATIC without typewriter */}
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Pare de depender de freelancers.
          <br />
          <span className="text-primary">A KRYA constrói tudo</span>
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

        {/* Trust indicators */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {[
            { value: "100+", label: "Projetos entregues" },
            { value: "50+", label: "Clientes satisfeitos" },
            { value: "12", label: "Tipos de serviços" },
            { value: "24h", label: "Resposta rápida" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-2.5 bg-primary/60 rounded-full" />
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default Hero;
