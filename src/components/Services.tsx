import { useState, useMemo, useRef, useEffect } from "react";
import { 
  Search,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Crown,
  Clock,
  Users,
  TrendingUp,
  Star,
  Zap,
  Package,
  ArrowRight,
  Quote,
  Shield,
  DollarSign,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion, AnimatePresence } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";
import { servicesData, type PricingPlan } from "@/data/servicesData";


const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState(0);
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const index = (e as CustomEvent).detail;
      if (typeof index === "number" && index >= 0 && index < servicesData.length) {
        setSelectedService(index);
        setCurrentPlanIndex(0);
      }
    };
    window.addEventListener("select-service", handler);
    return () => window.removeEventListener("select-service", handler);
  }, []);

  const filteredServices = useMemo(() => {
    if (!searchTerm) return servicesData;
    return servicesData.filter((s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const currentService = filteredServices[selectedService] || filteredServices[0];
  const plans = currentService?.plans || [];

  const handleServiceSelect = (index: number) => {
    setSelectedService(index);
    setCurrentPlanIndex(0);
  };

  const nextPlan = () => {
    setCurrentPlanIndex((prev) => Math.min(prev + 1, plans.length - 1));
  };

  const prevPlan = () => {
    setCurrentPlanIndex((prev) => Math.max(prev - 1, 0));
  };

  const whatsappNumber = "5561993086986";
  const whatsappLink = (serviceName: string, planName: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Olá! Quero contratar o serviço "${serviceName}" - Plano ${planName}. Vamos conversar?`
    )}`;

  return (
    <section id="servicos" className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line" />
      <div className="absolute inset-0 bg-[linear-gradient(hsl(152_76%_50%/0.015)_1px,transparent_1px),linear-gradient(90deg,hsl(152_76%_50%/0.015)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          {/* Glowing badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase">
              Serviços
            </span>
          </motion.div>

          {/* Main title — bigger, bolder */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.1]">
            <AnimatedText text="Soluções " animation="cyber" triggerOnScroll />
            <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="text-gradient">
                <AnimatedText text="sob medida" animation="neon" triggerOnScroll delay={0.3} />
              </span>
              {/* Underline glow */}
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 0.7 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
            </span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-xl mx-auto">
            Cada serviço é projetado para gerar resultado real. Escolha o ideal para o seu negócio.
          </p>
        </ScrollReveal>

        {/* Search bar */}
        <ScrollReveal className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Pesquisar serviço..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedService(0);
              }}
              className="w-full pl-11 pr-4 py-3 glass-premium spec-sweep luxe-hover rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
            />
          </div>
        </ScrollReveal>

        {/* Service category pills */}
        <ScrollReveal className="mb-8">
          <div
            ref={carouselRef}
            className="flex gap-2 sm:gap-3 overflow-x-auto pb-3 scrollbar-hide justify-start sm:justify-center flex-wrap sm:flex-nowrap"
          >
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              const isActive = index === selectedService;
              return (
                <motion.button
                  key={service.name}
                  onClick={() => handleServiceSelect(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-card/60 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {service.name}
                </motion.button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Service detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentService?.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto"
          >
            {/* Tagline */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4"
              >
                <Zap className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary text-xs font-semibold uppercase tracking-wider">Proposta de Valor</span>
              </motion.div>
              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-foreground max-w-2xl mx-auto mb-3">
                {currentService.tagline}
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                {currentService.benefit}
              </p>
            </div>

            {/* Pricing cards */}
            {/* Mobile carousel */}
            <div className="sm:hidden relative mb-8">
              <motion.div
                key={currentPlanIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {plans[currentPlanIndex] && (
                  <PricingCard
                    plan={plans[currentPlanIndex]}
                    serviceName={currentService.name}
                    whatsappLink={whatsappLink}
                  />
                )}
              </motion.div>

              {plans.length > 1 && (
                <>
                  <button
                    onClick={prevPlan}
                    disabled={currentPlanIndex === 0}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-8 h-8 rounded-full bg-card/80 border border-border flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextPlan}
                    disabled={currentPlanIndex === plans.length - 1}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-8 h-8 rounded-full bg-card/80 border border-border flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-10"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <div className="flex justify-center gap-2 mt-6">
                {plans.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPlanIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentPlanIndex ? "w-6 bg-primary" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop grid */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-6 mb-8">
              {plans.map((plan) => (
                <PricingCard
                  key={plan.name}
                  plan={plan}
                  serviceName={currentService.name}
                  whatsappLink={whatsappLink}
                />
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-premium spec-sweep luxe-hover rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Para Quem É</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{currentService.audience}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="glass-premium spec-sweep luxe-hover rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Resultados Comprovados</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{currentService.results}</p>
              </motion.div>
            </div>

            {/* 3 Modules with deliverables */}
            <div className="mb-8">
              <div className="flex items-center gap-2 justify-center mb-5">
                <Package className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">3 Módulos de Entrega</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentService.modules.map((mod, i) => (
                  <motion.div
                    key={mod.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="glass-premium spec-sweep luxe-hover rounded-xl p-5 relative overflow-hidden group hover:border-primary/40 transition-colors"
                  >
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <h4 className="font-heading text-sm font-bold text-foreground">{mod.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed mb-3">{mod.scope}</p>
                    
                    {/* Deliverables */}
                    <div className="border-t border-border/50 pt-3 mt-auto">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary/70 block mb-2">Entregáveis:</span>
                      <div className="space-y-1.5">
                        {mod.deliverables.map((d, di) => (
                          <div key={di} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-primary shrink-0" />
                            <span className="text-muted-foreground text-xs">{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-8 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-5 sm:p-6 relative overflow-hidden"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-xs text-muted-foreground ml-1">Caso real</span>
              </div>
              <p className="text-foreground text-sm sm:text-base leading-relaxed italic mb-4">
                "{currentService.testimonial.text}"
              </p>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={currentService.testimonial.photo}
                    alt={currentService.testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                    loading="lazy"
                    width={48}
                    height={48}
                  />
                  <div>
                    <p className="text-foreground text-sm font-semibold">{currentService.testimonial.name}</p>
                    <p className="text-muted-foreground text-xs">{currentService.testimonial.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 text-primary text-xs font-bold">
                  <TrendingUp className="w-3 h-3" />
                  {currentService.testimonial.result}
                </span>
              </div>
            </motion.div>

            {/* Deadline + ROI + Guarantee row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3 glass-premium spec-sweep luxe-hover rounded-xl p-4"
              >
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">Prazo de Entrega</span>
                  <p className="text-foreground text-sm font-medium">{currentService.deadline}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex items-start gap-3 glass-premium spec-sweep luxe-hover rounded-xl p-4"
              >
                <DollarSign className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">Retorno (ROI)</span>
                  <p className="text-foreground text-sm font-medium">{currentService.roiMetric}</p>
                  <p className="text-muted-foreground text-xs mt-1">{currentService.roiJustification}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 glass-premium spec-sweep luxe-hover rounded-xl p-4"
              >
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">Garantia</span>
                  <p className="text-foreground text-sm font-medium">{currentService.guarantee}</p>
                </div>
              </motion.div>
            </div>


            {/* Link to full page */}
            <div className="mt-8 text-center">
              <RayBorder rounded="rounded-xl" className="inline-block">
                <Link
                  to={`/servicos/${currentService.slug}`}
                  className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card/60 text-primary font-heading font-semibold text-sm uppercase tracking-wider hover:bg-primary/10 transition-all group"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver página completa com orçamento
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </RayBorder>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* WhatsApp contact */}
        <ScrollReveal className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card/40 border border-primary/20 glow-border">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground text-sm">Dúvidas? Fale direto:</span>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors"
            >
              (61) 99308-6986
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

function PricingCard({
  plan,
  serviceName,
  whatsappLink,
}: {
  plan: PricingPlan;
  serviceName: string;
  whatsappLink: (service: string, plan: string) => string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative rounded-2xl p-6 sm:p-8 border transition-all h-full flex flex-col ${
        plan.popular
          ? "bg-card/80 border-primary/50 shadow-lg shadow-primary/10"
          : "bg-card/40 border-border"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
            <Crown className="w-3 h-3" />
            Recomendado
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-heading text-lg font-bold text-foreground uppercase tracking-wide">
          {plan.name}
        </h3>
        <p className="font-heading text-3xl sm:text-4xl font-bold text-primary mt-2">
          {plan.price}
        </p>
        <p className="text-muted-foreground text-xs mt-1">pagamento único</p>
      </div>

      <div className="space-y-3 flex-1 mb-8">
        {plan.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-muted-foreground text-sm">{feature}</span>
          </div>
        ))}
      </div>

      <RayBorder rounded="rounded-xl">
        <a
          href={whatsappLink(serviceName, plan.name)}
          target="_blank"
          rel="noopener noreferrer"
          className={`relative z-10 group flex items-center justify-center gap-2 w-full text-center py-4 rounded-xl font-heading font-bold text-sm uppercase tracking-wider transition-all ${
            plan.popular
              ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
              : "bg-card border-0 text-primary hover:bg-primary/10"
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Contratar Agora
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </RayBorder>
    </motion.div>
  );
}

export default Services;
