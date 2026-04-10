import { 
  Globe, 
  Smartphone, 
  ShoppingCart, 
  LayoutDashboard, 
  Video, 
  Bot,
  FileCode2,
  Target,
  ScanSearch,
} from "lucide-react";
import testimonialCarlos from "@/assets/testimonial-carlos.jpg";
import testimonialAna from "@/assets/testimonial-ana.jpg";
import testimonialRoberto from "@/assets/testimonial-roberto.jpg";
import testimonialMarcos from "@/assets/testimonial-marcos.jpg";
import testimonialFernanda from "@/assets/testimonial-fernanda.jpg";
import testimonialThiago from "@/assets/testimonial-thiago.jpg";
import testimonialLuciana from "@/assets/testimonial-luciana.jpg";
import testimonialJuliana from "@/assets/testimonial-juliana.jpg";

export interface ServiceModule {
  title: string;
  scope: string;
  deliverables: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  result: string;
  photo: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

export interface ServiceCategory {
  icon: React.ElementType;
  slug: string;
  name: string;
  tagline: string;
  benefit: string;
  audience: string;
  results: string;
  modules: ServiceModule[];
  deadline: string;
  testimonial: Testimonial;
  roiJustification: string;
  roiMetric: string;
  guarantee: string;
  plans: PricingPlan[];
}

export const servicesData: ServiceCategory[] = [
  {
    icon: Target,
    slug: "landing-pages",
    name: "Landing Pages",
    tagline: "Páginas que convertem visitantes em clientes — no piloto automático",
    benefit: "Cada elemento da página é projetado com uma única missão: fazer o visitante tomar ação. Copy persuasiva, design focado e funil otimizado.",
    audience: "Empreendedores digitais, infoprodutores, clínicas, escritórios e negócios locais que investem em tráfego pago e precisam maximizar cada centavo gasto em anúncios.",
    results: "Aumento médio de 40% na taxa de conversão, redução de 60% no custo por lead e ROI positivo já na primeira semana de campanha ativa.",
    modules: [
      { title: "Estratégia & Copywriting", scope: "Mapeamento completo do público-alvo, pesquisa de concorrentes, criação de headline magnética, body copy persuasiva com gatilhos mentais e estrutura de funil AIDA.", deliverables: ["Documento de estratégia", "Copy completa da página", "Mapa de calor referência"] },
      { title: "Design & Desenvolvimento", scope: "Layout responsivo mobile-first, seções de prova social, formulários inteligentes com validação, botão flutuante WhatsApp, animações de scroll e carregamento otimizado (<2s).", deliverables: ["Página publicada", "Versão mobile otimizada", "Integração WhatsApp"] },
      { title: "Otimização & Rastreamento", scope: "Instalação de pixel Facebook/Google, configuração de eventos de conversão, meta tags SEO, teste de velocidade PageSpeed 90+, e relatório de performance inicial.", deliverables: ["Pixels instalados", "SEO on-page", "Relatório PageSpeed"] },
    ],
    deadline: "5 a 10 dias úteis",
    testimonial: { name: "Carlos M.", role: "Dono de clínica odontológica", text: "Antes da landing page, eu gastava R$ 2.000 em anúncios e recebia 10 leads. Agora, com o mesmo investimento, recebo 45 leads qualificados por mês.", result: "+350% em leads qualificados", photo: testimonialCarlos },
    roiJustification: "Uma landing page de R$ 350 que gera 50 leads/mês a R$ 7 cada — enquanto a média do mercado é R$ 25 por lead. O investimento se paga na primeira semana.",
    roiMetric: "ROI de 5x no primeiro mês",
    guarantee: "Ajustes ilimitados nos primeiros 15 dias até sua aprovação total",
    plans: [
      { name: "Essencial", price: "R$ 350", features: ["Página de alta conversão", "Copy persuasiva profissional", "Botão WhatsApp integrado", "Design responsivo", "Pixel de rastreamento", "Domínio incluso por 1 ano", "Entrega em 5 dias úteis"] },
      { name: "Performance", price: "R$ 500", popular: true, features: ["Tudo do plano Essencial", "Estrutura avançada multi-seção", "Vídeo e galeria integrados", "Formulário com automação", "SEO avançado + Schema", "Teste A/B configurado", "Suporte 30 dias pós-entrega"] },
    ],
  },
  {
    icon: Globe,
    slug: "sites-institucionais",
    name: "Sites Institucionais",
    tagline: "Sua empresa com presença profissional que gera autoridade e vendas",
    benefit: "Um site institucional que não é apenas um cartão de visitas digital, mas uma máquina de credibilidade que trabalha 24h para converter visitantes em oportunidades de negócio.",
    audience: "Empresas consolidadas, escritórios de advocacia, clínicas médicas, consultorias, indústrias e profissionais liberais que precisam transmitir confiança e profissionalismo online.",
    results: "Aumento de 70% na credibilidade percebida, 3x mais contatos orgânicos via Google e redução de 40% na dependência de tráfego pago.",
    modules: [
      { title: "Arquitetura & Conteúdo", scope: "Definição da árvore de páginas, wireframes navegáveis, redação institucional otimizada para SEO, organização de portfólio/serviços e estrutura de blog.", deliverables: ["Wireframe aprovado", "Textos institucionais", "Estrutura de navegação"] },
      { title: "Design & Programação", scope: "Layout exclusivo alinhado à identidade visual, responsividade total, painel administrativo intuitivo, integração Google Analytics 4, formulários de contato e mapa interativo.", deliverables: ["Site publicado", "Painel admin", "Google Analytics configurado"] },
      { title: "SEO & Performance", scope: "Otimização técnica completa (meta tags, sitemap XML, robots.txt, schema markup), compressão de imagens, cache configurado, indexação no Google Search Console e relatório inicial de posicionamento.", deliverables: ["SEO técnico completo", "Search Console ativo", "Relatório de posição"] },
    ],
    deadline: "10 a 20 dias úteis",
    testimonial: { name: "Ana Paula R.", role: "Advogada tributarista", text: "Desde que lancei o site, recebo em média 8 consultas orgânicas por semana sem gastar nada em anúncios. Minha autoridade na área aumentou significativamente.", result: "+32 consultas orgânicas/mês", photo: testimonialAna },
    roiJustification: "Um site de R$ 600 que aparece no Google e gera 30+ contatos orgânicos por mês substitui R$ 1.500/mês em anúncios. Payback em menos de 15 dias.",
    roiMetric: "Economia de R$ 18.000/ano em ads",
    guarantee: "Revisões ilimitadas no design até aprovação + 90 dias de suporte técnico",
    plans: [
      { name: "Essencial", price: "R$ 600", features: ["Até 5 páginas otimizadas", "Design responsivo exclusivo", "Formulário de contato inteligente", "SEO técnico completo", "Domínio + hospedagem 1 ano", "Google Analytics configurado", "Entrega em 10 dias úteis"] },
      { name: "Autoridade", price: "R$ 1.200", popular: true, features: ["Tudo do plano Essencial", "Até 10 páginas + Blog", "Painel administrativo completo", "SEO avançado + Schema Markup", "Integração redes sociais", "Chat online integrado", "Suporte 90 dias pós-entrega"] },
    ],
  },
  {
    icon: Bot,
    slug: "inteligencia-artificial",
    name: "Inteligência Artificial",
    tagline: "Atendimento 24/7 que vende, qualifica e nunca tira férias",
    benefit: "Um assistente virtual treinado com dados do seu negócio que atende, qualifica leads e fecha vendas automaticamente — enquanto sua equipe foca no que importa.",
    audience: "E-commerces com alto volume de mensagens, clínicas com agendamento, imobiliárias, SaaS e qualquer negócio que perde vendas por demora no atendimento.",
    results: "Redução de 80% no tempo de resposta, aumento de 35% nas vendas por atendimento automatizado e economia de R$ 2.500+/mês em folha.",
    modules: [
      { title: "Mapeamento & Fluxos", scope: "Análise completa do processo de vendas/atendimento, criação de árvore de decisão, definição de respostas inteligentes, integração com FAQ existente e mapeamento de objeções comuns.", deliverables: ["Fluxograma do bot", "Base de conhecimento", "Scripts de vendas"] },
      { title: "Desenvolvimento & Treinamento", scope: "Programação da IA conversacional, treinamento com dados reais do negócio, integração com WhatsApp Business API, conexão com CRM/planilha e configuração de horários.", deliverables: ["Bot funcional", "Integração WhatsApp", "Painel de controle"] },
      { title: "Testes & Evolução", scope: "Testes com 50+ cenários reais, ajustes de linguagem e tom, configuração de escalonamento para humano, relatórios semanais de performance e otimização contínua por 30 dias.", deliverables: ["Relatório de testes", "Dashboard de métricas", "Otimização 30 dias"] },
    ],
    deadline: "7 a 15 dias úteis",
    testimonial: { name: "Roberto S.", role: "Dono de e-commerce de moda", text: "O chatbot responde 85% das dúvidas sozinho. Minha equipe de atendimento reduziu de 3 pessoas para 1, e as vendas noturnas aumentaram 40%.", result: "Economia de R$ 5.000/mês em equipe", photo: testimonialRoberto },
    roiJustification: "Um chatbot de R$ 800 substitui um atendente que custaria R$ 2.500+/mês em salário + encargos, com disponibilidade 24/7 e zero faltas.",
    roiMetric: "Economia de R$ 30.000/ano",
    guarantee: "30 dias de otimização contínua inclusos + ajustes ilimitados nos fluxos",
    plans: [
      { name: "Essencial", price: "R$ 800", features: ["Chatbot WhatsApp inteligente", "Respostas automáticas treinadas", "Até 500 conversas/mês", "Integração com 1 canal", "Painel de métricas", "Suporte por email", "Entrega em 7 dias úteis"] },
      { name: "Avançado", price: "R$ 1.500", popular: true, features: ["Tudo do plano Essencial", "Conversas ilimitadas", "IA treinada com seus dados", "Integração CRM + planilha", "Escalonamento para humano", "Relatórios semanais", "Suporte prioritário 90 dias"] },
    ],
  },
  {
    icon: Smartphone,
    slug: "apps-mobile",
    name: "Apps Mobile",
    tagline: "Seu negócio no bolso do cliente — fidelização que gera recorrência",
    benefit: "Um aplicativo nativo que transforma clientes esporádicos em usuários fiéis, com notificações push que trazem de volta e experiência premium que diferencia sua marca.",
    audience: "Startups validando MVP, negócios com modelo de assinatura, academias, restaurantes, marketplaces e empresas que precisam de engajamento mobile constante.",
    results: "Aumento de 50% na retenção, 2x mais engajamento comparado a site mobile e NPS acima de 60 nos primeiros 90 dias.",
    modules: [
      { title: "UX Research & Prototipação", scope: "Pesquisa de personas, benchmarking de concorrentes, wireframes de todas as telas, protótipo interativo clicável no Figma e validação com usuários reais antes do desenvolvimento.", deliverables: ["Personas documentadas", "Protótipo Figma", "Relatório de validação"] },
      { title: "Desenvolvimento & Backend", scope: "Programação nativa iOS/Android (React Native), desenvolvimento do backend com API REST, banco de dados, sistema de autenticação, notificações push e integração com APIs externas.", deliverables: ["App funcional", "API documentada", "Sistema de push"] },
      { title: "QA, Publicação & Suporte", scope: "Testes em 15+ dispositivos, correção de bugs, publicação na App Store e Google Play, configuração de analytics, monitoramento de crashes e suporte técnico por 60 dias.", deliverables: ["App publicado nas lojas", "Analytics configurado", "Suporte 60 dias"] },
    ],
    deadline: "30 a 60 dias úteis",
    testimonial: { name: "Marcos L.", role: "Fundador de app de delivery regional", text: "O app da KRYA nos ajudou a sair do zero para 3.200 usuários ativos em 4 meses. A qualidade é idêntica a apps de empresas grandes.", result: "3.200 usuários ativos em 4 meses", photo: testimonialMarcos },
    roiJustification: "Um app de R$ 2.000 que gera recorrência mensal com 200 usuários a R$ 29/mês = R$ 5.800/mês. Payback em menos de 1 mês.",
    roiMetric: "Receita recorrente de R$ 5.800/mês",
    guarantee: "60 dias de suporte técnico + publicação garantida nas lojas",
    plans: [
      { name: "MVP", price: "R$ 2.000", features: ["App para 1 plataforma", "Até 8 telas essenciais", "Design UI/UX moderno", "Notificações push", "Autenticação de usuários", "Publicação na loja", "Entrega em 30 dias úteis"] },
      { name: "Completo", price: "R$ 4.000", popular: true, features: ["Tudo do plano MVP", "iOS + Android nativos", "Telas ilimitadas", "Painel admin web", "Integração com APIs", "Analytics avançado", "Suporte 90 dias"] },
    ],
  },
  {
    icon: ShoppingCart,
    slug: "lojas-virtuais",
    name: "Lojas Virtuais",
    tagline: "Sua loja vendendo 24h por dia com checkout que não perde venda",
    benefit: "E-commerce profissional com checkout otimizado que reduz abandono de carrinho, integração com todas as formas de pagamento e gestão simplificada de produtos e pedidos.",
    audience: "Lojistas físicos migrando para o digital, marcas próprias, artesãos, distribuidores e empreendedores que querem escalar vendas online sem depender de marketplace.",
    results: "Faturamento médio de R$ 15k/mês nos primeiros 90 dias, taxa de conversão 3x superior a marketplaces e margem de lucro 20% maior sem comissões.",
    modules: [
      { title: "Catálogo & Estratégia Comercial", scope: "Cadastro profissional de produtos com fotos otimizadas, descrições que vendem (SEO), categorização inteligente, definição de preços competitivos e estratégia de frete.", deliverables: ["Catálogo completo", "Fotos otimizadas", "Estratégia de preços"] },
      { title: "Loja & Checkout Otimizado", scope: "Design do e-commerce focado em conversão, carrinho persistente, checkout em 2 passos, integração Pix/cartão/boleto, cálculo automático de frete e cupons de desconto.", deliverables: ["Loja publicada", "Checkout configurado", "Pagamentos ativos"] },
      { title: "Marketing & Gestão", scope: "Pixel Facebook/Google, remarketing configurado, email de carrinho abandonado, painel de gestão com relatórios de vendas, estoque e clientes.", deliverables: ["Pixels instalados", "Automação de carrinho", "Painel de gestão"] },
    ],
    deadline: "15 a 25 dias úteis",
    testimonial: { name: "Fernanda C.", role: "Dona de loja de cosméticos naturais", text: "Saí do Instagram para uma loja profissional e meu faturamento triplicou em 2 meses. O checkout por Pix aumentou a conversão absurdamente.", result: "Faturamento 3x maior em 60 dias", photo: testimonialFernanda },
    roiJustification: "Uma loja de R$ 900 que fatura R$ 5k/mês sem pagar comissões de marketplace (15-20%). Economia de R$ 750 a R$ 1.000/mês só em comissões.",
    roiMetric: "ROI de 5x no primeiro mês",
    guarantee: "30 dias de suporte + treinamento completo no painel de gestão",
    plans: [
      { name: "Starter", price: "R$ 900", features: ["Até 100 produtos", "Carrinho + checkout otimizado", "Pix, cartão e boleto", "Cálculo de frete automático", "Gestão de estoque", "Domínio incluso 1 ano", "Entrega em 15 dias úteis"] },
      { name: "Growth", price: "R$ 1.800", popular: true, features: ["Tudo do plano Starter", "Produtos ilimitados", "Cupons e promoções", "Email carrinho abandonado", "Relatórios avançados", "Multi-vendedores", "Suporte 60 dias"] },
    ],
  },
  {
    icon: FileCode2,
    slug: "saas",
    name: "SaaS (PRD)",
    tagline: "Transforme sua ideia em produto digital com receita recorrente",
    benefit: "Do conceito ao MVP funcional — construímos sua plataforma SaaS completa com autenticação, dashboard, planos de assinatura e infraestrutura escalável para crescer com você.",
    audience: "Fundadores com ideias validadas, startups em estágio inicial, empresas que querem digitalizar processos internos e empreendedores buscando receita recorrente.",
    results: "MVP validado em 30-45 dias, capacidade de onboardar os primeiros 100 usuários pagantes e infraestrutura preparada para escalar até 10.000 usuários.",
    modules: [
      { title: "Discovery & Documentação (PRD)", scope: "Pesquisa de mercado e concorrentes, documento de requisitos do produto (PRD), definição de funcionalidades do MVP, fluxos de usuário completos, wireframes e roadmap técnico de 6 meses.", deliverables: ["PRD completo", "Wireframes", "Roadmap técnico"] },
      { title: "Desenvolvimento Full-Stack", scope: "Frontend React moderno, backend com API REST/GraphQL, banco de dados PostgreSQL, autenticação multi-método, dashboard do usuário, painel admin, sistema de permissões e integrações.", deliverables: ["Plataforma funcional", "Documentação da API", "Painel admin"] },
      { title: "Deploy, Monetização & Escala", scope: "Infraestrutura cloud (AWS/Vercel), CI/CD automatizado, integração com gateway de pagamento (Stripe/Pagar.me), planos de assinatura, analytics de produto e monitoramento 24/7.", deliverables: ["Sistema em produção", "Pagamentos ativos", "Monitoramento"] },
    ],
    deadline: "30 a 90 dias úteis",
    testimonial: { name: "Thiago A.", role: "Fundador de plataforma de gestão para academias", text: "A KRYA entregou em 45 dias o que outras empresas orçaram para 6 meses. Hoje tenho 87 academias pagando R$ 149/mês na plataforma.", result: "R$ 12.963/mês em receita recorrente", photo: testimonialThiago },
    roiJustification: "Um SaaS de R$ 3.000 com 50 assinantes a R$ 99/mês gera R$ 4.950/mês de receita recorrente. Payback em menos de 1 mês com crescimento exponencial.",
    roiMetric: "Receita recorrente de R$ 4.950/mês",
    guarantee: "PRD detalhado antes do código + 60 dias de suporte técnico pós-launch",
    plans: [
      { name: "MVP", price: "R$ 3.000", features: ["MVP funcional completo", "Autenticação multi-método", "Dashboard do usuário", "Até 5 módulos core", "Banco de dados PostgreSQL", "Deploy em cloud incluso", "Entrega em 30 dias úteis"] },
      { name: "Scale", price: "R$ 6.000", popular: true, features: ["Tudo do plano MVP", "Módulos ilimitados", "Integração Stripe/Pagar.me", "Painel admin completo", "API documentada", "CI/CD + monitoramento", "Suporte 90 dias"] },
    ],
  },
  {
    icon: LayoutDashboard,
    slug: "dashboards",
    name: "Dashboards",
    tagline: "Decisões em segundos com dados visuais em tempo real",
    benefit: "Painéis interativos que transformam dados complexos em insights visuais instantâneos — para que você tome decisões baseadas em fatos, não em achismo.",
    audience: "CEOs, diretores comerciais, equipes de operação, gestores de marketing e qualquer líder que precisa de visibilidade total sobre KPIs críticos do negócio.",
    results: "Redução de 50% no tempo de análise, aumento de 25% na velocidade de tomada de decisão e identificação de gargalos 3x mais rápida.",
    modules: [
      { title: "Auditoria de Dados & KPIs", scope: "Mapeamento de todas as fontes de dados (planilhas, ERPs, APIs, bancos), definição dos KPIs prioritários, hierarquia de métricas e design da arquitetura de dados.", deliverables: ["Mapa de dados", "Lista de KPIs", "Arquitetura definida"] },
      { title: "Design & Desenvolvimento", scope: "Interface interativa com gráficos dinâmicos (barras, linhas, pizza, mapas de calor), filtros avançados por período/região/produto, drill-down em métricas e modo dark/light.", deliverables: ["Dashboard funcional", "Filtros configurados", "Gráficos interativos"] },
      { title: "Integração & Automação", scope: "Conexão em tempo real com APIs e bancos de dados, atualização automática programada, alertas por email/Slack quando métricas atingem limites, exportação PDF/Excel e acesso multi-usuário.", deliverables: ["Integrações ativas", "Alertas configurados", "Acessos criados"] },
    ],
    deadline: "10 a 20 dias úteis",
    testimonial: { name: "Luciana P.", role: "Diretora comercial de distribuidora", text: "Antes eu levava 2 horas montando relatórios no Excel. Agora abro o dashboard e tenho tudo em 10 segundos. Já evitamos 3 decisões erradas que custariam R$ 50k+.", result: "R$ 150k+ economizados em decisões", photo: testimonialLuciana },
    roiJustification: "Um dashboard de R$ 1.000 que evita uma única decisão errada de R$ 10.000 já se paga 10x. A visibilidade em tempo real é impossível de precificar.",
    roiMetric: "ROI de 10x na primeira decisão evitada",
    guarantee: "Treinamento da equipe incluso + 30 dias de ajustes e suporte",
    plans: [
      { name: "Essencial", price: "R$ 1.000", features: ["Até 8 gráficos interativos", "Dados em tempo real", "Filtros por período e categoria", "Design responsivo", "Exportar PDF/Excel", "Treinamento da equipe", "Entrega em 10 dias úteis"] },
      { name: "Enterprise", price: "R$ 2.500", popular: true, features: ["Tudo do plano Essencial", "Gráficos ilimitados", "Integração com ERPs/APIs", "Alertas automáticos", "Multi-usuários com permissões", "Drill-down avançado", "Suporte 60 dias"] },
    ],
  },
  {
    icon: Video,
    slug: "videos-promocionais",
    name: "Vídeos Promocionais",
    tagline: "Conteúdo visual que para o scroll e gera ação imediata",
    benefit: "Vídeos profissionais com roteiro estratégico, edição cinematográfica e formatos otimizados para cada plataforma — para que sua marca se destaque no feed.",
    audience: "Marcas em crescimento, lançamentos digitais, e-commerces que usam vídeo em anúncios, profissionais de saúde/beleza e qualquer negócio que precisa de conteúdo visual de alto impacto.",
    results: "Aumento de 80% no engajamento orgânico, 3x mais cliques em anúncios com vídeo e redução de 45% no CPA (custo por aquisição).",
    modules: [
      { title: "Roteiro & Direção Criativa", scope: "Briefing estratégico, pesquisa de referências visuais, criação do roteiro com storytelling, storyboard frame-a-frame, definição de trilha sonora e cronograma de produção.", deliverables: ["Roteiro aprovado", "Storyboard visual", "Referências"] },
      { title: "Produção & Pós-Produção", scope: "Captura profissional ou motion graphics, edição com color grading, motion graphics animado, trilha sonora licenciada, efeitos sonoros e legendas em português.", deliverables: ["Vídeo editado", "Motion graphics", "Legendas"] },
      { title: "Adaptação & Entrega", scope: "Versões otimizadas para Instagram (Reels/Stories/Feed), YouTube, TikTok e Facebook Ads. Thumbnail personalizada, revisões baseadas em feedback e entrega em alta resolução (4K).", deliverables: ["Versões para cada rede", "Thumbnails", "Arquivos em 4K"] },
    ],
    deadline: "5 a 10 dias úteis",
    testimonial: { name: "Juliana K.", role: "Infoprodutora digital", text: "O vídeo de vendas que a KRYA criou aumentou a conversão da minha página de 2% para 5.8%. Em um mês, o faturamento do lançamento dobrou.", result: "+190% na taxa de conversão", photo: testimonialJuliana },
    roiJustification: "Um vídeo de R$ 300 usado em anúncios pode gerar 10.000+ visualizações e centenas de leads a R$ 3 cada — enquanto criativos estáticos custam R$ 15+ por lead.",
    roiMetric: "CPA 5x menor com vídeo vs imagem",
    guarantee: "2 revisões inclusas no Essencial, 4 no Profissional — até sua aprovação total",
    plans: [
      { name: "Essencial", price: "R$ 300", features: ["Vídeo até 30 segundos", "Roteiro + edição profissional", "Trilha sonora licenciada", "Legendas em português", "2 formatos (Feed + Stories)", "2 revisões inclusas", "Entrega em 5 dias úteis"] },
      { name: "Impacto", price: "R$ 700", popular: true, features: ["Tudo do plano Essencial", "Vídeo até 60 segundos", "Motion graphics animado", "4 formatos (todas as redes)", "Locução profissional", "Thumbnail personalizada", "4 revisões inclusas"] },
    ],
  },
  {
    icon: ScanSearch,
    slug: "analise-de-sistemas",
    name: "Análise de Sistemas e Sites",
    tagline: "Descubra o que está travando sua presença digital — e transforme falhas em resultados",
    benefit: "Análise completa de sistemas e sites, abrangendo dashboards, lojas virtuais, microsites e todo tipo de presença digital. Focamos em quatro pilares: segurança, performance, SEO e experiência do usuário. Realizamos uma auditoria completa, identificando falhas de segurança, otimizando o tempo de carregamento, analisando palavras-chave e a usabilidade do site.",
    audience: "Empresas e profissionais com qualquer tipo de presença digital — sites, sistemas, dashboards, e-commerces ou microsites — que precisam identificar por que não geram resultados esperados.",
    results: "Melhoria média de 45 pontos no PageSpeed, correção de falhas SSL em 100% dos casos, aumento de 60% no tráfego orgânico e redução de 35% na taxa de rejeição após implementação das recomendações.",
    modules: [
      { title: "Auditoria Técnica", scope: "Análise completa do certificado SSL e vulnerabilidades, profiling de performance com Core Web Vitals (LCP, FID, CLS), teste de carregamento mobile e desktop, verificação de infraestrutura e hospedagem.", deliverables: ["Relatório SSL/Segurança", "Score Core Web Vitals", "Diagnóstico de performance"] },
      { title: "SEO & Conteúdo", scope: "Pesquisa de palavras-chave do nicho, análise de estrutura on-page (headings, meta tags, alt text), verificação de sitemap e robots.txt, auditoria de links internos e externos, análise de concorrentes.", deliverables: ["Mapa de keywords", "Checklist SEO on-page", "Análise de concorrentes"] },
      { title: "UX & Recomendações", scope: "Avaliação de navegabilidade e usabilidade em mobile e desktop, análise de fluxo do usuário, identificação de pontos de atrito, relatório final consolidado com priorização de correções e roadmap de melhorias.", deliverables: ["Relatório UX completo", "Roadmap de melhorias", "Plano de ação priorizado"] },
    ],
    deadline: "5 a 7 dias úteis (análise única) / Relatório mensal contínuo",
    testimonial: { name: "Marcos R.", role: "Dono de e-commerce de moda", text: "Descobrimos que nosso site demorava 8 segundos para carregar no celular e o SSL estava mal configurado. Após as correções da KRYA, o PageSpeed foi de 32 para 91 e as vendas orgânicas dobraram em 2 meses.", result: "+184% vendas orgânicas", photo: testimonialMarcos },
    roiJustification: "Ao corrigir falhas e otimizar, sua presença digital se torna mais segura, rápida, visível e eficaz — sem gastar mais em anúncios.",
    roiMetric: "Até 3x mais conversões sem aumentar investimento em ads",
    guarantee: "Se a análise não identificar pelo menos 10 pontos de melhoria acionáveis, devolvemos 100% do valor",
    plans: [
      { name: "Análise Única", price: "R$ 500 – R$ 1.500", features: ["Auditoria completa dos 4 pilares", "Relatório detalhado com 20+ páginas", "Teste SSL e vulnerabilidades", "Score PageSpeed mobile e desktop", "Pesquisa de palavras-chave", "Análise de concorrentes SEO", "Avaliação UX com heatmap", "Roadmap priorizado de melhorias", "Reunião de apresentação dos resultados"] },
      { name: "Manutenção Mensal", price: "R$ 500 – R$ 3.000/mês", popular: true, features: ["Tudo da Análise Única", "Monitoramento contínuo de segurança", "Relatório mensal de performance", "Correções técnicas inclusas", "Otimização SEO on-page mensal", "Acompanhamento de Core Web Vitals", "Testes A/B de usabilidade", "Suporte prioritário via WhatsApp", "Reunião mensal de resultados"] },
    ],
  },
];
