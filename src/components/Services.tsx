import { useState, useMemo, useRef } from "react";
import { 
  Globe, 
  Smartphone, 
  ShoppingCart, 
  LayoutDashboard, 
  Video, 
  Mic, 
  FileCode2,
  Layers,
  Target,
  Store,
  Bot,
  Search,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Crown
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion, AnimatePresence } from "framer-motion";

interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

interface ServiceCategory {
  icon: React.ElementType;
  name: string;
  plans: PricingPlan[];
}

const servicesData: ServiceCategory[] = [
  {
    icon: Target,
    name: "Landing Pages",
    plans: [
      {
        name: "Básico",
        price: "R$ 350",
        features: [
          "Página simples",
          "Botões de redes sociais",
          "Apresentação de serviços",
          "Redirecionamento para WhatsApp",
          "Design responsivo",
          "Domínio incluso",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 500",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Melhor estrutura de conversão",
          "Vídeos e imagens integrados",
          "Seções mais completas",
          "Layout mais elaborado",
        ],
      },
    ],
  },
  {
    icon: Globe,
    name: "Sites Institucionais",
    plans: [
      {
        name: "Básico",
        price: "R$ 600",
        features: [
          "Até 5 páginas",
          "Design responsivo",
          "Formulário de contato",
          "SEO básico",
          "Domínio incluso",
          "Hospedagem 1 ano",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 1.200",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Até 10 páginas",
          "Blog integrado",
          "Painel administrativo",
          "SEO avançado",
        ],
      },
    ],
  },
  {
    icon: Bot,
    name: "Inteligência Artificial",
    plans: [
      {
        name: "Básico",
        price: "R$ 800",
        features: [
          "Chatbot WhatsApp",
          "Respostas automáticas",
          "Até 500 mensagens/mês",
          "Integração básica",
          "Suporte por email",
          "Relatórios mensais",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 1.500",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Mensagens ilimitadas",
          "IA personalizada",
          "Integração com CRM",
          "Suporte prioritário",
        ],
      },
    ],
  },
  {
    icon: Smartphone,
    name: "Apps Mobile",
    plans: [
      {
        name: "Básico",
        price: "R$ 2.000",
        features: [
          "App para 1 plataforma",
          "Até 5 telas",
          "Design moderno",
          "Notificações push",
          "Publicação na loja",
          "Suporte 30 dias",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 4.000",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "iOS e Android",
          "Telas ilimitadas",
          "Painel admin",
          "Integração com APIs",
        ],
      },
    ],
  },
  {
    icon: ShoppingCart,
    name: "Lojas Virtuais",
    plans: [
      {
        name: "Básico",
        price: "R$ 900",
        features: [
          "Até 50 produtos",
          "Carrinho de compras",
          "Pagamento integrado",
          "Design responsivo",
          "Gestão de estoque",
          "Domínio incluso",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 1.800",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Produtos ilimitados",
          "Marketplace",
          "Cupons e promoções",
          "Relatórios avançados",
        ],
      },
    ],
  },
  {
    icon: FileCode2,
    name: "SaaS (PRD)",
    plans: [
      {
        name: "Básico",
        price: "R$ 3.000",
        features: [
          "MVP funcional",
          "Autenticação de usuários",
          "Dashboard básico",
          "Até 3 módulos",
          "Banco de dados",
          "Deploy incluso",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 6.000",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Módulos ilimitados",
          "Integração com APIs",
          "Planos de assinatura",
          "Analytics avançado",
        ],
      },
    ],
  },
  {
    icon: LayoutDashboard,
    name: "Dashboards",
    plans: [
      {
        name: "Básico",
        price: "R$ 1.000",
        features: [
          "Até 5 gráficos",
          "Dados em tempo real",
          "Design responsivo",
          "Filtros básicos",
          "Exportar relatórios",
          "Suporte 30 dias",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 2.500",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Gráficos ilimitados",
          "Integração com APIs",
          "Alertas automáticos",
          "Multi-usuários",
        ],
      },
    ],
  },
  {
    icon: Video,
    name: "Vídeos Promocionais",
    plans: [
      {
        name: "Básico",
        price: "R$ 300",
        features: [
          "Vídeo até 30s",
          "Edição profissional",
          "Trilha sonora",
          "1 revisão inclusa",
          "Formato para redes",
          "Entrega em 5 dias",
        ],
      },
      {
        name: "Profissional",
        price: "R$ 700",
        popular: true,
        features: [
          "Tudo do plano Básico",
          "Vídeo até 60s",
          "Motion graphics",
          "3 revisões inclusas",
          "Locução profissional",
        ],
      },
    ],
  },
];

const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState(0);
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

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
      `Olá! Tenho interesse no serviço "${serviceName}" - Plano ${planName}. Gostaria de mais informações.`
    )}`;

  return (
    <section id="servicos" className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line" />
      <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.015)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.015)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            // Serviços
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <AnimatedText text="Soluções " animation="cyber" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text="sob medida" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Escolha o serviço ideal e o plano que melhor se adapta às suas necessidades.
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
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-card/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
            />
          </div>
        </ScrollReveal>

        {/* Service category pills - horizontal scroll */}
        <ScrollReveal className="mb-12">
          <div
            ref={carouselRef}
            className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide justify-start sm:justify-center flex-wrap sm:flex-nowrap"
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
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-card/60 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {service.name}
                </motion.button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Pricing cards with carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentService?.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            {/* Mobile carousel with arrows */}
            <div className="sm:hidden relative">
              <div className="overflow-hidden">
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
              </div>

              {/* Navigation arrows */}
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

              {/* Dots indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {plans.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPlanIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentPlanIndex
                        ? "w-6 bg-primary"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop grid */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-6">
              {plans.map((plan) => (
                <PricingCard
                  key={plan.name}
                  plan={plan}
                  serviceName={currentService.name}
                  whatsappLink={whatsappLink}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* WhatsApp contact */}
        <ScrollReveal className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card/40 border border-primary/20 glow-border">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground text-sm">Fale conosco:</span>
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
            Mais Popular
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
      </div>

      <div className="space-y-3 flex-1 mb-8">
        {plan.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-muted-foreground text-sm">{feature}</span>
          </div>
        ))}
      </div>

      <a
        href={whatsappLink(serviceName, plan.name)}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full text-center py-3 rounded-xl font-heading font-semibold text-sm uppercase tracking-wider transition-all ${
          plan.popular
            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
            : "bg-card border border-primary/40 text-primary hover:bg-primary/10"
        }`}
      >
        Solicitar Serviço
      </a>
    </motion.div>
  );
}

export default Services;
