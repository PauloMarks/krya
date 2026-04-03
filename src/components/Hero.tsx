import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import MatrixBackground from "./MatrixBackground";
import AnimatedText from "./AnimatedText";
import kryaLogo from "@/assets/krya-logo.png";
import { motion } from "framer-motion";

const Hero = () => {
  const stats = [
    { value: "100+", label: "Projetos entregues" },
    { value: "50+", label: "Clientes satisfeitos" },
    { value: "12", label: "Tipos de serviços" },
    { value: "24h", label: "Resposta rápida" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <MatrixBackground />

      {/* Radial glow center - CSS only, no JS animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="relative z-10 section-container text-center py-20 overflow-hidden">
        {/* KRYA Logo with enhanced floating effect */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative inline-block">
            <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 blur-2xl animate-pulse" />
            <img 
              src={kryaLogo} 
              alt="KRYA - Soluções de publicidade com IA" 
              className="h-40 sm:h-52 md:h-64 w-auto mx-auto relative z-10 drop-shadow-[0_0_30px_hsl(145_80%_42%/0.25)]"
            />
          </div>
        </motion.div>

        {/* Badge with scan effect */}
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-primary/20 mb-8 glow-border scan-line-overlay"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </motion.div>

        {/* Main headline */}
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
          <motion.span
            className="inline-block text-shimmer"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, type: "spring" }}
          >
            Pare de depender de freelancers.
          </motion.span>
          <br />
          <motion.span
            className="inline-block mt-2 text-primary text-shimmer"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
          >
            A KRYA constrói tudo
          </motion.span>
          <br />
          <motion.span
            className="inline-block mt-1 text-shimmer"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, type: "spring" }}
          >
            que seu negócio precisa.
          </motion.span>
        </h2>

        {/* Subheadline */}
        <motion.p 
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed text-shimmer"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2, type: "spring" }}
        >
          Você agora tem uma agência que entrega SaaS, sites, landing pages, apps, marketplace, vídeos, locução, chatbot e dashboards com qualidade de empresa grande — mesmo que você esteja começando pequeno.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="relative group">
            {/* Raios animados - reduzidos para performance */}
            <div className="absolute inset-0 -m-16 pointer-events-none">
              <div className="absolute inset-0 animate-spin-rays">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 origin-left"
                    style={{
                      transform: `rotate(${i * 45}deg)`,
                      width: '120px',
                      height: '2px',
                    }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-primary to-transparent animate-ray-pulse rounded-full" style={{ animationDelay: `${i * 0.15}s` }} />
                  </div>
                ))}
              </div>
              <div className="absolute inset-4 rounded-2xl border border-primary/30 animate-ring-pulse" />
            </div>
            <div className="absolute -inset-8 bg-primary/15 rounded-3xl blur-2xl animate-mega-pulse pointer-events-none" />
            <Button variant="hero3d" size="xl" className="relative z-10 !bg-gradient-to-b !from-[hsl(145,40%,22%)] !via-[hsl(145,45%,16%)] !to-[hsl(145,50%,12%)] !shadow-[0_6px_0_hsl(145_50%_8%),0_8px_25px_rgba(0,0,0,0.6),0_0_40px_hsl(145_80%_42%/0.4),0_0_80px_hsl(145_80%_42%/0.2)] animate-mega-pulse">
              <span className="flex flex-col items-center leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                <span className="uppercase font-black text-base text-orange-400 tracking-wider">⚡ Quero transformar ⚡</span>
                <span className="text-sm font-semibold text-white/90">minha ideia em lucro</span>
              </span>
            </Button>
          </a>
          <a href="#servicos">
            <Button variant="heroOutline" size="xl" className="animate-electric-border">
              <span className="flex flex-col items-center leading-tight">
                <span className="uppercase font-black">Ver nossos</span>
                <span className="text-sm font-medium">serviços</span>
              </span>
            </Button>
          </a>
        </motion.div>

        {/* Portfolio Button */}
        <motion.div 
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <a href="/portfolio">
            <Button variant="outline" size="lg" className="animate-pulse-glow">
              <span className="uppercase font-bold">Ver Portfolio</span>
            </Button>
          </a>
        </motion.div>

        {/* Trust indicators with counter animation */}
        <motion.div 
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.15 }}
            >
              <motion.div 
                className="text-2xl sm:text-3xl font-bold text-primary animate-number-glow"
                whileHover={{ scale: 1.15 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-20 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <motion.div 
            className="w-1.5 h-2.5 bg-primary/60 rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* Bottom gradient line - animated */}
      <div className="absolute bottom-0 left-0 right-0 neon-line-animated" />
    </section>
  );
};

export default Hero;
