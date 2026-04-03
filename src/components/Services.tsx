import { useState, useMemo, useRef, useEffect } from "react";
import { 
  Globe, 
  Smartphone, 
  ShoppingCart, 
  LayoutDashboard, 
  Video, 
  Bot,
  FileCode2,
  Target,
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
  ArrowRight
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion, AnimatePresence } from "framer-motion";

interface ServiceModule {
  title: string;
  scope: string;
}

interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

interface ServiceCategory {
  icon: React.ElementType;
  name: string;
  benefit: string;
  audience: string;
  results: string;
  modules: ServiceModule[];
  deadline: string;
  socialProof: string;
  roiJustification: string;
  plans: PricingPlan[];
}

const servicesData: ServiceCategory[] = [
  {
    icon: Target,
    name: "Landing Pages",
    benefit: "Conversão máxima com páginas que vendem enquanto você dorme",
    audience: "Empreendedores, infoprodutores e negócios locais que precisam captar leads ou vender online rapidamente",
    results: "Aumento médio de 40% na taxa de conversão e redução de 60% no custo por lead em campanhas pagas",
    modules: [
      { title: "Estratégia & Copy", scope: "Pesquisa de público, copywriting persuasivo, estrutura de conversão e mapa de calor" },
      { title: "Design & Desenvolvimento", scope: "Layout responsivo, animações, formulários inteligentes e integração com WhatsApp" },
      { title: "Otimização & Entrega", scope: "Testes A/B, SEO on-page, velocidade de carregamento e pixel de rastreamento" },
    ],
    deadline: "5 a 10 dias úteis",
    socialProof: "Mais de 300 landing pages entregues com taxa média de conversão de 12%",
    roiJustification: "Uma landing page de R$ 350 que gera 50 leads/mês a R$ 7 cada — o investimento se paga na primeira semana",
    plans: [
      {
        name: "Básico",
        price: "R$ 350",
        features: [
          "Página simples e objetiva",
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
          "Estrutura avançada de conversão",
          "Vídeos e imagens integrados",
          "Seções completas com copy",
          "Layout premium elaborado",
        ],
      },
    ],
  },
  {
    icon: Globe,
    name: "Sites Institucionais",
    benefit: "Autoridade digital que transforma visitantes em clientes fiéis",
    audience: "Empresas, escritórios, clínicas e profissionais liberais que precisam de presença online profissional",
    results: "Aumento de até 70% na credibilidade percebida e 3x mais contatos orgânicos via Google",
    modules: [
      { title: "Planejamento & Arquitetura", scope: "Definição de páginas, estrutura de navegação, wireframes e conteúdo institucional" },
      { title: "Design & Programação", scope: "Layout exclusivo, responsividade total, painel admin e integração com Google Analytics" },
      { title: "SEO & Performance", scope: "Otimização para buscadores, velocidade, meta tags, sitemap e indexação no Google" },
    ],
    deadline: "10 a 20 dias úteis",
    socialProof: "Mais de 500 sites institucionais criados para empresas em todo o Brasil",
    roiJustification: "Um site de R$ 600 que aparece no Google e gera 30+ contatos orgânicos por mês elimina a dependência de anúncios",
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
    benefit: "Atendimento 24/7 que nunca tira férias e vende por você",
    audience: "Negócios com alto volume de atendimento, e-commerces e empresas que querem escalar sem contratar",
    results: "Redução de 80% no tempo de resposta e aumento de 35% nas vendas com atendimento automatizado",
    modules: [
      { title: "Mapeamento & Fluxos", scope: "Análise do negócio, criação de fluxos conversacionais e definição de respostas inteligentes" },
      { title: "Desenvolvimento do Bot", scope: "Programação da IA, treinamento com dados do negócio e integração com WhatsApp/site" },
      { title: "Testes & Otimização", scope: "Testes com usuários reais, ajustes de linguagem, relatórios e melhoria contínua" },
    ],
    deadline: "7 a 15 dias úteis",
    socialProof: "Chatbots KRYA já geraram mais de 50.000 conversas automatizadas para nossos clientes",
    roiJustification: "Um chatbot de R$ 800/mês substitui um atendente que custaria R$ 2.500+, com disponibilidade 24/7",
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
    benefit: "Seu negócio no bolso de cada cliente, gerando fidelização real",
    audience: "Startups, negócios recorrentes e empresas que querem oferecer experiência mobile premium aos clientes",
    results: "Aumento de 50% na retenção de clientes e 2x mais engajamento comparado a sites mobile",
    modules: [
      { title: "UX & Prototipação", scope: "Pesquisa de usuário, wireframes, protótipos interativos e validação do fluxo" },
      { title: "Desenvolvimento Nativo", scope: "Programação iOS/Android, back-end, notificações push e integração com APIs" },
      { title: "Publicação & Suporte", scope: "Publicação nas lojas (App Store/Play Store), testes QA e suporte pós-lançamento" },
    ],
    deadline: "30 a 60 dias úteis",
    socialProof: "Mais de 80 apps publicados com avaliação média de 4.7 estrelas nas lojas",
    roiJustification: "Um app de R$ 2.000 que gera recorrência mensal se paga em 2-3 meses com fidelização de clientes",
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
    benefit: "Sua loja vendendo 24h por dia, com checkout profissional e seguro",
    audience: "Lojistas, marcas próprias e empreendedores que querem migrar para o digital ou escalar vendas online",
    results: "Faturamento médio de R$ 15k/mês nos primeiros 90 dias com tráfego e loja otimizados",
    modules: [
      { title: "Catálogo & Estrutura", scope: "Cadastro de produtos, categorias, variações, fotos otimizadas e descrições que vendem" },
      { title: "Loja & Pagamentos", scope: "Design do e-commerce, carrinho, checkout, integração com Pix/cartão e frete automático" },
      { title: "Marketing & Analytics", scope: "Pixel de rastreamento, remarketing, cupons, relatórios de vendas e painel de gestão" },
    ],
    deadline: "15 a 25 dias úteis",
    socialProof: "Lojas criadas pela KRYA já venderam mais de R$ 2 milhões combinados",
    roiJustification: "Uma loja de R$ 900 que fatura R$ 5k/mês representa ROI de 5x já no primeiro mês",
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
    benefit: "Transforme sua ideia em um produto digital que gera receita recorrente",
    audience: "Fundadores, startups e empresas que querem lançar plataformas digitais com modelo de assinatura",
    results: "MVP validado em 30 dias com capacidade de gerar os primeiros 100 usuários pagantes",
    modules: [
      { title: "Discovery & PRD", scope: "Pesquisa de mercado, documento de requisitos, fluxos de usuário e roadmap técnico" },
      { title: "Desenvolvimento Full-Stack", scope: "Front-end, back-end, banco de dados, autenticação, dashboard e APIs" },
      { title: "Deploy & Escala", scope: "Infraestrutura cloud, CI/CD, monitoramento, planos de assinatura e analytics" },
    ],
    deadline: "30 a 90 dias úteis",
    socialProof: "12 plataformas SaaS lançadas com receita recorrente ativa",
    roiJustification: "Um SaaS de R$ 3.000 com 50 assinantes a R$ 99/mês gera R$ 4.950/mês — payback em 1 mês",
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
    benefit: "Decisões baseadas em dados reais, não em achismo",
    audience: "Gestores, equipes comerciais e operações que precisam visualizar KPIs e métricas em tempo real",
    results: "Redução de 50% no tempo de análise e aumento de 25% na velocidade de tomada de decisão",
    modules: [
      { title: "Levantamento de Dados", scope: "Mapeamento de fontes de dados, KPIs prioritários e definição de visualizações" },
      { title: "Design & Desenvolvimento", scope: "Interface interativa, gráficos dinâmicos, filtros avançados e responsividade" },
      { title: "Integração & Automação", scope: "Conexão com APIs, atualização em tempo real, alertas e exportação de relatórios" },
    ],
    deadline: "10 a 20 dias úteis",
    socialProof: "Dashboards KRYA monitoram mais de R$ 50 milhões em operações de nossos clientes",
    roiJustification: "Um dashboard de R$ 1.000 que evita 1 decisão errada por mês já se paga no primeiro uso",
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
    benefit: "Conteúdo visual que prende atenção e gera ação imediata",
    audience: "Marcas, lançamentos digitais e empresas que usam redes sociais como canal principal de aquisição",
    results: "Aumento de 80% no engajamento em redes sociais e 3x mais cliques em anúncios com vídeo",
    modules: [
      { title: "Roteiro & Storyboard", scope: "Criação do roteiro, definição visual, referências e cronograma de produção" },
      { title: "Produção & Edição", scope: "Captura/animação, edição profissional, motion graphics e trilha sonora" },
      { title: "Finalização & Formatos", scope: "Revisões, versões para redes sociais, legendas e entrega em alta qualidade" },
    ],
    deadline: "5 a 10 dias úteis",
    socialProof: "Mais de 1.000 vídeos produzidos com alcance total de 5 milhões de visualizações",
    roiJustification: "Um vídeo de R$ 300 usado em anúncios pode gerar 10.000+ visualizações e centenas de leads",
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

  // Listen for footer service clicks
  useState(() => {
    const handler = (e: Event) => {
      const index = (e as CustomEvent).detail;
      if (typeof index === "number" && index >= 0 && index < servicesData.length) {
        setSelectedService(index);
        setCurrentPlanIndex(0);
      }
    };
    window.addEventListener("select-service", handler);
    return () => window.removeEventListener("select-service", handler);
  });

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
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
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
            {/* Benefit headline */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4"
              >
                <Zap className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary text-xs font-semibold uppercase tracking-wider">Benefício Central</span>
              </motion.div>
              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-foreground max-w-2xl mx-auto">
                {currentService.benefit}
              </h3>
            </div>

            {/* Audience & Results */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-xl bg-card/50 border border-border p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Público-Alvo</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{currentService.audience}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="rounded-xl bg-card/50 border border-border p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Resultados Esperados</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{currentService.results}</p>
              </motion.div>
            </div>

            {/* 3 Modules */}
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
                    className="rounded-xl bg-card/60 border border-border p-5 relative overflow-hidden group hover:border-primary/40 transition-colors"
                  >
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <h4 className="font-heading text-sm font-bold text-foreground">{mod.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">{mod.scope}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Deadline + Social Proof + ROI row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3 rounded-xl bg-card/40 border border-border p-4"
              >
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">Prazo</span>
                  <p className="text-muted-foreground text-sm">{currentService.deadline}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex items-start gap-3 rounded-xl bg-card/40 border border-border p-4"
              >
                <Star className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">Prova Social</span>
                  <p className="text-muted-foreground text-sm">{currentService.socialProof}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 rounded-xl bg-card/40 border border-border p-4"
              >
                <TrendingUp className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">ROI</span>
                  <p className="text-muted-foreground text-sm">{currentService.roiJustification}</p>
                </div>
              </motion.div>
            </div>

            {/* Pricing cards */}
            {/* Mobile carousel */}
            <div className="sm:hidden relative">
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
        className={`group flex items-center justify-center gap-2 w-full text-center py-3.5 rounded-xl font-heading font-semibold text-sm uppercase tracking-wider transition-all ${
          plan.popular
            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
            : "bg-card border border-primary/40 text-primary hover:bg-primary/10"
        }`}
      >
        Solicitar Agora
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  );
}

export default Services;
