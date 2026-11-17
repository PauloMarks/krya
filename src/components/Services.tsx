import { useState, useMemo, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { servicesData, type PricingPlan } from "@/data/servicesData";


const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState(0);
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);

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
    <section id="servicos" className="py-12 sm:py-20 md:py-24 bg-gradient-hero relative z-[2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line" />
      <div className="absolute inset-0 master-grid" />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="mb-10 sm:mb-14">
          <div className="flex justify-between items-center border-b border-border pb-5 mb-8"><span className="type-label text-gold">Soluções sob medida</span><span className="type-mono text-muted-foreground">KRYA / Serviços</span></div>
          <h2 className="type-display-xl">Nossos serviços.<br /><em className="font-editorial text-gold">Sua próxima conquista.</em></h2>
          <p className="type-body-lg text-muted-foreground max-w-xl mt-6">Cada serviço é projetado para gerar resultado real. Escolha o ideal para o seu negócio.</p>
        </ScrollReveal>

        {/* Search bar */}
        <ScrollReveal className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Pesquisar serviço..."
              aria-label="Pesquisar serviço"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedService(0);
              }}
              className="w-full pl-11 pr-4 py-3 master-field rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
            />
          </div>
        </ScrollReveal>

        {/* Service category pills */}
        <ScrollReveal className="mb-8">
          <div
            className="master-filters pb-3"
          >
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              const isActive = index === selectedService;
              return (
                <Button
                  key={service.name}
                  onClick={() => handleServiceSelect(index)}
                  variant={isActive ? "chrome" : "outline"}
                  aria-pressed={isActive}
                  className="text-sm"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {service.name}
                </Button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Service detail panel */}
        {!currentService ? <div className="py-12 border-y border-border text-center text-muted-foreground" role="status">Nenhum serviço encontrado.</div> : <AnimatePresence mode="wait">
          <motion.div
            key={currentService?.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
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
                <span className="type-label text-primary">Proposta de Valor</span>
              </motion.div>
              <h3 className="type-h2 text-foreground max-w-2xl mx-auto mb-3">
                {currentService.tagline}
              </h3>
              <p className="type-body-lg text-muted-foreground max-w-2xl mx-auto">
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
                  <Button variant="outline" size="icon" aria-label="Plano anterior"
                    onClick={prevPlan}
                    disabled={currentPlanIndex === 0}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-8 h-8 rounded-full bg-card/80 border border-border flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" aria-label="Próximo plano"
                    onClick={nextPlan}
                    disabled={currentPlanIndex === plans.length - 1}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-8 h-8 rounded-full bg-card/80 border border-border flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-10"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </>
              )}

              <div className="flex justify-center gap-2 mt-6">
                {plans.map((_, i) => (
                  <Button variant="ghost" size="icon" aria-label={`Ver plano ${i + 1}`}
                    key={i}
                    onClick={() => setCurrentPlanIndex(i)}
                    aria-pressed={i === currentPlanIndex}
                    className={`!h-10 !w-10 !p-0 rounded-full transition-colors ${
                      i === currentPlanIndex ? "text-primary" : "text-muted-foreground/30"
                    }`}
                  ><span className="w-2 h-2 bg-current rounded-full" /></Button>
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
                className="master-field rounded-lg p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="type-label text-primary">Para Quem É</span>
                </div>
                <p className="type-body text-muted-foreground">{currentService.audience}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="master-field rounded-lg p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="type-label text-primary">Resultados Comprovados</span>
                </div>
                <p className="type-body text-muted-foreground">{currentService.results}</p>
              </motion.div>
            </div>

            {/* 3 Modules with deliverables */}
            <div className="mb-8">
              <div className="flex items-center gap-2 justify-center mb-5">
                <Package className="w-4 h-4 text-primary" />
                <span className="type-label text-primary">3 Módulos de Entrega</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {currentService.modules.map((mod, i) => (
                  <motion.div
                    key={mod.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="glass-premium rounded-xl p-5 relative group hover:border-primary/40 transition-colors"
                  >
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-xl" />
                    <div className="flex items-center gap-2 mb-3">
                      <span className="shrink-0 w-7 h-7 rounded-full bg-primary/15 text-primary type-label flex items-center justify-center">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h4 className="type-h4 text-foreground">{mod.title}</h4>
                    </div>
                    <p className="type-body text-muted-foreground mb-3">{mod.scope}</p>

                    {/* Deliverables */}
                    <div className="border-t border-border/50 pt-3 mt-auto">
                      <span className="type-label text-primary/80 block mb-2">Entregáveis</span>
                      <div className="space-y-1.5">
                        {mod.deliverables.map((d, di) => (
                          <div key={di} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-primary shrink-0" />
                            <span className="type-caption text-muted-foreground">{d}</span>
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
                <Star className="w-4 h-4 text-star fill-star" />
                <Star className="w-4 h-4 text-star fill-star" />
                <Star className="w-4 h-4 text-star fill-star" />
                <Star className="w-4 h-4 text-star fill-star" />
                <Star className="w-4 h-4 text-star fill-star" />
                <span className="type-caption text-muted-foreground ml-1">Caso real</span>
              </div>
              <p className="type-body-lg type-editorial-italic text-foreground mb-4">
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
                    <p className="type-title text-foreground">{currentService.testimonial.name}</p>
                    <p className="type-caption text-muted-foreground">{currentService.testimonial.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 text-primary type-label">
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
                className="flex items-start gap-3 master-field rounded-lg p-4"
              >
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="type-label text-primary block mb-1">Prazo de Entrega</span>
                  <p className="type-title text-foreground">{currentService.deadline}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex items-start gap-3 master-field rounded-lg p-4"
              >
                <DollarSign className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="type-label text-primary block mb-1">Retorno (ROI)</span>
                  <p className="type-title text-foreground">{currentService.roiMetric}</p>
                  <p className="type-caption text-muted-foreground mt-1">{currentService.roiJustification}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 master-field rounded-lg p-4"
              >
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="type-label text-primary block mb-1">Garantia</span>
                  <p className="type-title text-foreground">{currentService.guarantee}</p>
                </div>
              </motion.div>
            </div>


            {/* Link to full page */}
            <div className="mt-8 text-center">
              <Button asChild variant="outline" size="lg" className="max-w-full h-auto"><Link to={`/servicos/${currentService.slug}`}><ExternalLink />Ver página completa com orçamento<ArrowRight /></Link></Button>
            </div>
          </motion.div>
        </AnimatePresence>}

        {/* WhatsApp contact */}
        <ScrollReveal className="mt-16 text-center">
          <div className="inline-flex flex-wrap justify-center items-center gap-3 px-6 py-4 rounded-2xl bg-card/40 border border-primary/20 glow-border">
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
      className={`glass-premium relative rounded-2xl px-6 pb-6 pt-14 sm:px-8 sm:pb-8 sm:pt-16 h-full flex flex-col ${
        plan.popular ? "shadow-lg shadow-primary/10" : ""
      }`}
    >
      {plan.popular && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] flex justify-center pointer-events-none">
          <span className="inline-flex min-h-8 max-w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-center text-[10px] sm:text-[11px] leading-none font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-lg shadow-primary/25">
            <Crown className="w-3 h-3 shrink-0" />
            Recomendado
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="type-h4 text-foreground uppercase tracking-wide">
          {plan.name}
        </h3>
        <p className="type-display text-primary mt-2">
          {plan.price}
        </p>
        <p className="type-caption text-muted-foreground mt-1">pagamento único</p>
      </div>

      <div className="space-y-3 flex-1 mb-8">
        {plan.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="type-body text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>

      <Button asChild variant={plan.popular ? "hero3d" : "outline"} size="lg" className="w-full"><a href={whatsappLink(serviceName, plan.name)} target="_blank" rel="noopener noreferrer"><MessageCircle />Contratar Agora<ArrowRight /></a></Button>
    </motion.div>
  );
}

export default Services;
