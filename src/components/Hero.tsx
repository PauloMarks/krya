import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import MatrixBackground from "./MatrixBackground";
import AnimatedText from "./AnimatedText";
import kryaLogo from "@/assets/krya-logo.png";

const Hero = () => {

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Matrix Rain Effect */}
      <MatrixBackground />

      {/* Subtle background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Corner accent lines like PrimeDev */}
      <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-primary/60 to-transparent" />
      <div className="absolute top-0 left-0 w-[1px] h-32 bg-gradient-to-b from-primary/60 to-transparent" />
      <div className="absolute top-0 right-0 w-32 h-[1px] bg-gradient-to-l from-primary/60 to-transparent" />
      <div className="absolute top-0 right-0 w-[1px] h-32 bg-gradient-to-b from-primary/60 to-transparent" />

      <div className="relative z-10 section-container text-center py-20 overflow-hidden">
        {/* KRYA Logo with floating effect */}
        <div className="mb-8 animate-fade-up">
          <div className="relative inline-block animate-float">
            <img 
              src={kryaLogo} 
              alt="KRYA - Soluções de publicidade com IA" 
              className="h-40 sm:h-52 md:h-64 w-auto mx-auto drop-shadow-[0_0_30px_hsl(145_80%_42%/0.2)]"
            />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-primary/20 mb-8 animate-fade-up glow-border" style={{ animationDelay: '0.1s' }}>
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </div>

        {/* Main headline with animated letters */}
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
          <AnimatedText 
            text="Pare de depender de freelancers." 
            animation="wave" 
            delay={0.2}
          />
          <br />
          <span className="text-primary">
            <AnimatedText 
              text="A KRYA constrói tudo" 
              animation="bounce" 
              delay={0.6}
            />
          </span>
          <br />
          <AnimatedText 
            text="que seu negócio precisa." 
            animation="wave" 
            delay={1}
          />
        </h2>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Você agora tem uma agência que entrega SaaS, sites, landing pages, apps, marketplace, vídeos, locução, chatbot e dashboards com qualidade de empresa grande — mesmo que você esteja começando pequeno.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="relative group">
            {/* Raios animados saindo do botão */}
            <div className="absolute inset-0 -m-6 pointer-events-none">
              {/* Raios rotativos */}
              <div className="absolute inset-0 animate-spin-rays">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 origin-left"
                    style={{
                      transform: `rotate(${i * 30}deg)`,
                      width: '60px',
                      height: '2px',
                    }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-primary via-yellow-400/80 to-transparent animate-ray-pulse rounded-full" style={{ animationDelay: `${i * 0.15}s` }} />
                  </div>
                ))}
              </div>
              {/* Anel pulsante */}
              <div className="absolute inset-2 rounded-2xl border-2 border-primary/40 animate-ring-pulse" />
              <div className="absolute inset-0 rounded-2xl border border-yellow-400/20 animate-ring-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
            {/* Glow atrás do botão */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-yellow-400/20 to-primary/30 rounded-3xl blur-xl animate-mega-pulse pointer-events-none" />
            <Button variant="hero3d" size="xl" className="relative z-10 !bg-gradient-to-b !from-[hsl(145,90%,45%)] !via-[hsl(145,85%,38%)] !to-[hsl(145,80%,30%)] !shadow-[0_6px_0_hsl(145_80%_25%),0_8px_25px_rgba(0,0,0,0.5),0_0_40px_hsl(145_80%_42%/0.5),0_0_80px_hsl(145_80%_42%/0.3)] animate-mega-pulse">
              <span className="flex flex-col items-center leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                <span className="uppercase font-black text-base text-orange-400 tracking-wider">⚡ Quero transformar ⚡</span>
                <span className="text-sm font-medium text-white/95">minha ideia em lucro</span>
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

        {/* Portfolio Button */}
        <div className="mt-6 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <a href="/portfolio">
            <Button 
              variant="outline" 
              size="lg" 
              className="animate-pulse-glow"
            >
              <span className="uppercase font-bold">Ver Portfolio</span>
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
              <div className="text-2xl sm:text-3xl font-bold text-primary text-glow">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-2.5 bg-primary/60 rounded-full" />
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 neon-line" />
    </section>
  );
};

export default Hero;
