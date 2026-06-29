import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2, Zap } from "lucide-react";
import { motion } from "framer-motion";
import kryaLogo from "@/assets/krya-logo.png";

const Hero = () => {
  const stats = [
    { value: "100+", label: "Projetos entregues" },
    { value: "50+", label: "Clientes satisfeitos" },
    { value: "30 dias", label: "Entrega máxima" },
    { value: "24h", label: "Resposta rápida" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-white/[0.04] rounded-full blur-[160px]" />
      </div>
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.5] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      <div className="relative z-10 section-container py-20 sm:py-28 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-xs sm:text-sm text-white/80 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Conheça a KRYA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-white"
          >
            Pare de depender
            <br />
            de freelancers.
            <br />
            <span className="text-white/55">Seu sistema pronto em 30 dias.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-white/60 leading-relaxed"
          >
            Sites, SaaS, landing pages, aplicativos, chatbots e dashboards
            com qualidade de empresa grande — mesmo que você esteja começando pequeno.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-stretch sm:items-center"
          >
            <a
              href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
              target="_blank"
              rel="noopener noreferrer"
              data-cta="primary"
              aria-label="Comece agora no WhatsApp"
            >
              <Button variant="default" size="xl" className="w-full sm:w-auto">
                Comece Agora
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href="#servicos" data-cta="secondary" aria-label="Ver nossos serviços">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                Nossos Serviços
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-1 justify-center lg:justify-start text-xs text-white/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Sem compromisso
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Resposta em até 2h
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Orçamento gratuito
            </span>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-background/40 px-4 py-5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {s.value}
                </div>
                <div className="text-[11px] sm:text-xs text-white/50 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — logo + floating notification cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative h-[420px] sm:h-[520px] flex items-center justify-center"
        >
          {/* Center glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[380px] h-[380px] rounded-full bg-white/[0.05] blur-[80px]" />
          </div>
          {/* Concentric rings */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-white/10"
              style={{ width: 180 + i * 90, height: 180 + i * 90 }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
            />
          ))}
          {/* Logo */}
          <img
            src={kryaLogo}
            alt="KRYA"
            className="relative z-10 h-40 sm:h-56 w-auto drop-shadow-[0_0_60px_rgba(255,255,255,0.25)]"
          />

          {/* Floating notification cards */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="absolute top-8 left-2 sm:left-0 flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl"
          >
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">Projeto entregue</div>
              <div className="text-xs text-white/50">Há poucos segundos</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute bottom-10 right-2 sm:right-0 flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl"
          >
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">Novo orçamento</div>
              <div className="text-xs text-white/50">Resposta em 2h</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </section>
  );
};

export default Hero;
