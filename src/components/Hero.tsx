import { Button } from "@/components/ui/button";
import { Star, Zap } from "lucide-react";
import MatrixBackground from "./MatrixBackground";
import AnimatedText from "./AnimatedText";
import kryaLogo from "@/assets/krya-logo.png";
import { motion, useReducedMotion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";
import MagneticButton from "./MagneticButton";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const stats = [
    { value: "100+", label: "Projetos entregues" },
    { value: "50+", label: "Clientes satisfeitos" },
    { value: "10", label: "Tipos de serviços" },
    { value: "24h", label: "Resposta rápida" },
  ];

  // Ambient floating motes — intensity 4/5 (subtle but present)
  const motes = Array.from({ length: 18 });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <MatrixBackground />

      {/* Radial glow center */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
      </div>

      {/* Ambient motes — premium floating particles (desktop only) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block" aria-hidden>
        {motes.map((_, i) => {
          const left = (i * 53) % 100;
          const top = (i * 37) % 100;
          const size = 1 + (i % 3);
          const dur = 14 + (i % 7) * 2;
          const delay = (i % 5) * 0.8;
          const gold = i % 4 === 0;
          return (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                background: gold ? "hsl(42 70% 70% / 0.55)" : "hsl(152 76% 60% / 0.45)",
                boxShadow: gold
                  ? "0 0 8px hsl(42 70% 70% / 0.6)"
                  : "0 0 8px hsl(152 76% 60% / 0.5)",
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, (i % 2 === 0 ? 12 : -12), 0],
                opacity: [0, 0.9, 0],
              }}
              transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </div>

      {/* Film grain overlay — cinematic ambient texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.04] hidden md:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(152_76%_50%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(152_76%_50%/0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      <div className="relative z-10 section-container text-center py-12 sm:py-20 overflow-hidden">
        {/* KRYA Logo with enhanced floating effect */}
        <motion.div 
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative inline-flex items-center justify-center p-3 sm:p-4 md:p-5">
            {/* Pulse ring effect */}
            <motion.div
              className="absolute -inset-2 sm:-inset-3 md:-inset-4 rounded-full border border-primary/30"
              animate={{ scale: [1, 1.3, 1.3], opacity: [0.6, 0, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
              className="absolute -inset-2 sm:-inset-3 md:-inset-4 rounded-full border border-primary/20"
              animate={{ scale: [1, 1.5, 1.5], opacity: [0.4, 0, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }}
            />
            <div className="absolute inset-0 sm:-inset-2 md:-inset-3 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 blur-2xl" />
            {/* Orbital particles */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <motion.div
                key={deg}
                className={`absolute w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${i % 2 === 0 ? "bg-primary/60" : "bg-orange-400/60"}`}
                style={{
                  top: "50%", left: "50%",
                  transformOrigin: `0 ${44 + i * 3}px`,
                }}
                animate={{ rotate: [deg, deg + 360] }}
                transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "linear" }}
              />
            ))}
            <img 
              src={kryaLogo} 
              alt="KRYA - Sistemas sob medida com IA" 
              className="h-24 sm:h-36 md:h-48 lg:h-56 w-auto relative z-10 drop-shadow-[0_0_30px_hsl(152_76%_50%/0.25)]"
            />
          </div>
        </motion.div>

        {/* Editorial eyebrow — mono label */}
        <motion.div 
          className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-secondary/30 border border-primary/20 mb-4 sm:mb-8 glow-border scan-line-overlay"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <Zap className="w-4 h-4 text-primary" />
          <span className="type-label text-muted-foreground">Sistemas sob medida com IA</span>
        </motion.div>

        {/* Main headline — editorial scale */}
        <h1 className="mb-4 sm:mb-6">
          {/* Line 1 — strike-through (heading scale) */}
          <motion.span
            className="block type-h2 font-semibold relative overflow-visible"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <AnimatedText 
              text="Pare de depender de freelancers." 
              animation="glitch" 
              delay={0.1}
            />
            <motion.span
              className="absolute left-0 top-1/2 h-[3px] rounded-full bg-gradient-to-r from-primary via-primary to-transparent"
              initial={{ scaleX: 0, transformOrigin: "left" }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.3, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: "100%" }}
            />
            <motion.span
              className="absolute inset-0 bg-primary/20 rounded"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 0.2, delay: 0.5 }}
            />
          </motion.span>

          {/* Line 2 — HERO Fraunces editorial showpiece */}
          <motion.span
            className="block mt-3 sm:mt-4 type-hero relative"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, type: "spring", stiffness: 150, damping: 15 }}
          >
            <span className="absolute -inset-4 bg-primary/10 rounded-xl blur-xl -z-10" aria-hidden />
            <span className="relative text-primary drop-shadow-[0_0_30px_hsl(152_76%_50%/0.6)]">
              <AnimatedText 
                text="Seu sistema pronto em até 30 dias" 
                animation="neon" 
                delay={0.3}
              />
            </span>
            <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" aria-hidden />
          </motion.span>

          {/* Line 3 — editorial italic accent */}
          <motion.span
            className="block mt-3 sm:mt-4 type-editorial-italic text-foreground/80 text-2xl sm:text-3xl md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatedText 
              text="sem dor de cabeça, sem surpresas." 
              animation="cyber" 
              delay={0.5}
            />
          </motion.span>
        </h1>

        {/* Subheadline - cascading word reveal */}
        {/* Subheadline — editorial body large */}
        <motion.div 
          className="type-body-lg text-muted-foreground max-w-3xl mx-auto mb-6 sm:mb-10 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.35 }}
        >
          <span>Especialistas em </span>
          {["SaaS", "sites", "landing pages", "apps", "marketplaces", "dashboards", "sistemas web", "análise de sistemas", "vídeo", "locução", "chatbot"].map((word, i, arr) => {
            const isOrange = i % 2 === 0;
            return (
              <motion.span
                key={i}
                className={`${isOrange ? "text-orange-400" : "text-primary"} font-semibold inline-block relative`}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.03, duration: 0.2, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
              >
                {word}{i < arr.length - 1 ? <span className="text-muted-foreground font-normal">, </span> : " "}
              </motion.span>
            );
          })}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.3 }}
          >
            — qualidade de empresa grande, mesmo começando pequeno.
          </motion.span>
        </motion.div>

        {/* Urgência genuína — vagas do mês */}
        <motion.div
          className="flex justify-center mb-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-xs sm:text-sm font-medium text-foreground/90">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Poucas vagas abertas este mês · resposta em até 2h
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <MagneticButton>
            <a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer" className="relative group" aria-label="Entrar em contato via WhatsApp para transformar sua ideia em lucro" data-cta="primary">
              <RayBorder>
                <Button variant="hero3d" size="xl" className="relative z-10 !bg-gradient-to-b !from-[hsl(150,70%,16%)] !via-[hsl(150,75%,11%)] !to-[hsl(150,80%,7%)] !shadow-[0_6px_0_hsl(150_85%_4%),0_8px_25px_rgba(0,0,0,0.7),0_0_40px_hsl(152_76%_50%/0.35),0_0_80px_hsl(152_76%_50%/0.15)] w-full">
                  <span className="flex flex-col items-center leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                     <span className="uppercase font-black text-base text-orange-400 tracking-wider">⚡ SIM, QUERO COMEÇAR ⚡</span>
                     <span className="text-sm font-semibold text-white/90">agora mesmo</span>
                   </span>
                </Button>
              </RayBorder>
            </a>
          </MagneticButton>
          <a href="/portfolio" data-cta="secondary" aria-label="Ver cases entregues no portfolio">
            <RayBorder>
              <Button variant="heroOutline" size="xl" className="w-full">
                <span className="flex flex-col items-center leading-tight">
                  <span className="uppercase font-black">Ver cases</span>
                  <span className="text-sm font-medium">entregues</span>
                </span>
              </Button>
            </RayBorder>
          </a>
        </motion.div>

        {/* Microcopy — mono label / spec sheet */}
        <motion.p
          className="type-label text-muted-foreground/80 mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          <span>✓ Sem compromisso</span>
          <span>✓ Resposta em até 2h</span>
          <span>✓ Orçamento gratuito</span>
        </motion.p>


        {/* Prova social compacta — avatares + rating + credibilidade */}
        <motion.div
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <div className="flex items-center gap-1.5" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="inline-flex"
                initial={reduceMotion ? false : { opacity: 0, scale: 0, rotate: -270 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.6 + i * 0.12 }}
              >
                <Star className="w-7 h-7 fill-star text-star drop-shadow-[0_0_8px_hsl(var(--star)/0.55)]" strokeWidth={1.5} />
              </motion.span>
            ))}
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-1 text-orange-400 text-sm" aria-label="Avaliação 5 de 5 estrelas">
              {"★★★★★"}
              <span className="text-muted-foreground ml-2 text-xs">5.0 · 50+ clientes</span>
            </div>
            <span className="type-label text-muted-foreground/80 text-xs mt-0.5">
              100+ sistemas entregues · sem atraso
            </span>
          </div>
        </motion.div>

        {/* Trust indicators with counter animation */}
        <motion.div 
          className="mt-8 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.35 + index * 0.05 }}
            >
              <motion.div 
                className="type-display text-primary tabular-nums"
                whileHover={{ scale: 1.15 }}
              >
                {stat.value}
              </motion.div>
              <div className="type-label text-muted-foreground mt-2">{stat.label}</div>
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
