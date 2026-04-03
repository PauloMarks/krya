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

      {/* Radial glow center */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Animated corner accent lines */}
      <motion.div 
        className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-primary/60 to-transparent"
        initial={{ width: 0 }}
        animate={{ width: 128 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.div 
        className="absolute top-0 left-0 w-[1px] bg-gradient-to-b from-primary/60 to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 128 }}
        transition={{ duration: 1, delay: 0.7 }}
      />
      <motion.div 
        className="absolute top-0 right-0 h-[1px] bg-gradient-to-l from-primary/60 to-transparent"
        initial={{ width: 0 }}
        animate={{ width: 128 }}
        transition={{ duration: 1, delay: 0.9 }}
      />
      <motion.div 
        className="absolute top-0 right-0 w-[1px] bg-gradient-to-b from-primary/60 to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 128 }}
        transition={{ duration: 1, delay: 1.1 }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 section-container text-center py-20 overflow-hidden">
        {/* KRYA Logo with enhanced floating effect */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <motion.div 
            className="relative inline-block"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Logo glow ring */}
            <motion.div 
              className="absolute -inset-8 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 blur-2xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <img 
              src={kryaLogo} 
              alt="KRYA - Soluções de publicidade com IA" 
              className="h-40 sm:h-52 md:h-64 w-auto mx-auto relative z-10 drop-shadow-[0_0_30px_hsl(145_80%_42%/0.25)]"
            />
          </motion.div>
        </motion.div>

        {/* Badge with scan effect */}
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 border border-primary/20 mb-8 glow-border scan-line-overlay"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="w-4 h-4 text-primary" />
          </motion.div>
          <span className="text-sm text-muted-foreground">Transformamos Ideias em Sistemas</span>
        </motion.div>

        {/* Main headline with animated letters */}
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
          {/* Line 1 - dramatic entrance from left with glitch */}
          <motion.span
            className="inline-block relative overflow-visible"
            initial={{ opacity: 0, x: -100, rotateZ: -3 }}
            animate={{ opacity: 1, x: 0, rotateZ: 0 }}
            transition={{ duration: 0.9, delay: 0.3, type: "spring", stiffness: 60, damping: 12 }}
          >
            <AnimatedText 
              text="Pare de depender de freelancers." 
              animation="glitch" 
              delay={0.2}
            />
            {/* Animated strike-through line */}
            <motion.span
              className="absolute left-0 top-1/2 h-[3px] rounded-full bg-gradient-to-r from-primary via-primary to-transparent"
              initial={{ scaleX: 0, transformOrigin: "left" }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 2, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: "100%" }}
            />
            {/* Flash effect on strike */}
            <motion.span
              className="absolute inset-0 bg-primary/20 rounded"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 0.4, delay: 2 }}
            />
          </motion.span>
          <br />

          {/* Line 2 - explosive scale-in with neon glow */}
          <motion.span
            className="inline-block mt-2 relative"
            initial={{ opacity: 0, scale: 0.3, filter: "blur(20px)", y: 40 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.2, delay: 1, type: "spring", stiffness: 60, damping: 10 }}
          >
            {/* Background glow behind text */}
            <motion.span
              className="absolute -inset-4 bg-primary/10 rounded-xl blur-xl"
              animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative text-primary drop-shadow-[0_0_30px_hsl(145_80%_42%/0.6)]">
              <AnimatedText 
                text="A KRYA constrói tudo" 
                animation="neon" 
                delay={0.8}
              />
            </span>
            {/* Pulsing underline */}
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
              animate={{ opacity: [0, 1, 0], scaleX: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.span>
          <br />

          {/* Line 3 - slide up with typewriter scan */}
          <motion.span
            className="inline-block mt-1"
            initial={{ opacity: 0, y: 50, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatedText 
              text="que seu negócio precisa." 
              animation="cyber" 
              delay={1.4}
            />
          </motion.span>
        </h2>

        {/* Subheadline - cascading word reveal */}
        <motion.div 
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
        >
          <span>Você agora tem uma agência que entrega </span>
          {["SaaS", "sites", "landing pages", "apps", "marketplace", "vídeos", "locução", "chatbot", "dashboards"].map((word, i) => (
            <motion.span
              key={i}
              className="text-primary font-semibold inline-block relative"
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                delay: 2.3 + i * 0.15, 
                duration: 0.5, 
                type: "spring", 
                stiffness: 150 
              }}
              whileHover={{ 
                scale: 1.15, 
                textShadow: "0 0 20px hsl(145 80% 42% / 0.8)",
                transition: { duration: 0.2 }
              }}
            >
              {word}{i < 8 ? <span className="text-muted-foreground font-normal">, </span> : " "}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 4, duration: 1 }}
          >
            com qualidade de empresa grande — mesmo que você esteja começando pequeno.
          </motion.span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="relative group">
            {/* Raios animados saindo do botão */}
            <div className="absolute inset-0 -m-24 pointer-events-none">
              <div className="absolute inset-0 animate-spin-rays">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 origin-left"
                    style={{
                      transform: `rotate(${i * 18}deg)`,
                      width: '200px',
                      height: '3px',
                    }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-primary via-yellow-400/80 to-transparent animate-ray-pulse rounded-full" style={{ animationDelay: `${i * 0.08}s` }} />
                  </div>
                ))}
              </div>
              <div className="absolute inset-6 rounded-2xl border-2 border-primary/40 animate-ring-pulse" />
              <div className="absolute inset-2 rounded-3xl border border-yellow-400/20 animate-ring-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute -inset-4 rounded-3xl border border-primary/15 animate-ring-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <div className="absolute -inset-16 bg-gradient-to-r from-primary/30 via-yellow-400/20 to-primary/30 rounded-[40px] blur-3xl animate-mega-pulse pointer-events-none" />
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
