import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, X, ExternalLink, Filter, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import RayBorder from "@/components/ui/ray-border";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import PortfolioCard3D from "@/components/PortfolioCard3D";
import CountUp from "@/components/CountUp";

// Import images
import carDealership from "@/assets/portfolio/car-dealership-new.jpg";
import mechanicShop from "@/assets/portfolio/mechanic-shop-new.jpg";
import realEstate from "@/assets/portfolio/real-estate-new.jpg";
import petShop from "@/assets/portfolio/pet-shop-new.jpg";
import restaurant from "@/assets/portfolio/restaurant-new.jpg";
import pharmacy from "@/assets/portfolio/pharmacy-new.jpg";
import languageSchool from "@/assets/portfolio/language-school-new.jpg";
import gym from "@/assets/portfolio/gym-new.jpg";
import aesthetics from "@/assets/portfolio/aesthetics-new.jpg";
import doctor from "@/assets/portfolio/doctor-new.jpg";
import dentist from "@/assets/portfolio/dentist-new.jpg";
import beautySalon from "@/assets/portfolio/beauty-salon-new.jpg";
import barbershop from "@/assets/portfolio/barbershop.jpg";
import security from "@/assets/portfolio/security-new.jpg";
import carRental from "@/assets/portfolio/car-rental-new.jpg";
import equipmentRental from "@/assets/portfolio/equipment-rental-new.jpg";
import hotel from "@/assets/portfolio/hotel-new.jpg";
import airbnb from "@/assets/portfolio/airbnb-new.jpg";
import insurance from "@/assets/portfolio/insurance-new.jpg";
import florist from "@/assets/portfolio/florist-new.jpg";
import dispatch from "@/assets/portfolio/dispatch-new.jpg";
import beverage from "@/assets/portfolio/beverage-new.jpg";
import infoproducer from "@/assets/portfolio/infoproducer-new.jpg";
import lawyer from "@/assets/portfolio/lawyer-new.jpg";
import buffet from "@/assets/portfolio/buffet-new.jpg";
import psychologist from "@/assets/portfolio/psychologist-new.jpg";
import carWash from "@/assets/portfolio/car-wash-new.jpg";
import pizzeria from "@/assets/portfolio/pizzeria.jpg";
import barbershopPro from "@/assets/portfolio/barbershop-pro.jpg";
import beautySalon2 from "@/assets/portfolio/beauty-salon-2.jpg";
import manicure from "@/assets/portfolio/manicure.jpg";
import bakery from "@/assets/portfolio/bakery.jpg";
import chatbot from "@/assets/portfolio/chatbot.jpg";
import broker from "@/assets/portfolio/broker.jpg";
import projectMgmt from "@/assets/portfolio/project-management.jpg";
import barbershop3 from "@/assets/portfolio/barbershop-3.jpg";
import divinoReligious from "@/assets/portfolio/divino-religious.jpg";
import faImobiliaria from "@/assets/portfolio/fa-imobiliaria.jpg";
import pesquePague from "@/assets/portfolio/pesque-pague.jpg";
import pesquePagueMansao from "@/assets/portfolio/pesque-pague-mansao.jpg";
import jnManutencao from "@/assets/portfolio/jn-manutencao.jpg";
import ricardoReforma from "@/assets/portfolio/ricardo-reforma.jpg";
import kryaLogo from "@/assets/krya-logo.png";

interface BusinessSegment {
  id: string;
  name: string;
  emoji: string;
  image: string;
  solutions: string[];
  externalLink?: string;
  category: string;
}

const categories = [
  { id: "all", label: "Todos", emoji: "🌐" },
  { id: "beleza", label: "Beleza", emoji: "✂️" },
  { id: "alimentacao", label: "Alimentação", emoji: "🍽️" },
  { id: "saude", label: "Saúde", emoji: "🩺" },
  { id: "automotivo", label: "Automotivo", emoji: "🚗" },
  { id: "servicos", label: "Serviços", emoji: "💼" },
  { id: "construcao", label: "Construção Civil", emoji: "🔨" },
  { id: "tech", label: "Tecnologia", emoji: "💻" },
  { id: "imoveis", label: "Imóveis", emoji: "🏠" },
  { id: "hospedagem", label: "Hospedagem", emoji: "🏨" },
];

const segments: BusinessSegment[] = [
  { id: "car-dealership", name: "Lojas de Carros e Motos", emoji: "🚗", image: carDealership, solutions: ["Site institucional", "Catálogo de veículos", "Chatbot WhatsApp", "Sistema de agendamento", "Landing page"], category: "automotivo" },
  { id: "mechanic-shop", name: "Oficinas Mecânicas", emoji: "🧰", image: mechanicShop, solutions: ["Site institucional", "Sistema de orçamentos", "Chatbot WhatsApp", "Agendamento online", "Dashboard de gestão"], category: "automotivo" },
  { id: "real-estate", name: "Imobiliárias", emoji: "🏠", image: realEstate, solutions: ["Portal de imóveis", "CRM imobiliário", "Chatbot WhatsApp", "Tour virtual", "Landing page"], category: "imoveis" },
  { id: "pet-shop", name: "Pet Shop", emoji: "🐶", image: petShop, solutions: ["E-commerce", "Sistema de banho e tosa", "Chatbot WhatsApp", "Programa de fidelidade", "Delivery app"], category: "servicos" },
  { id: "restaurant", name: "Restaurantes", emoji: "🍽️", image: restaurant, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Reservas online", "Delivery app"], category: "alimentacao" },
  { id: "pharmacy", name: "Farmácias", emoji: "💊", image: pharmacy, solutions: ["E-commerce", "Sistema de delivery", "Chatbot WhatsApp", "Programa de descontos", "Gestão de estoque"], category: "saude" },
  { id: "language-school", name: "Escolas de Idiomas", emoji: "🏫", image: languageSchool, solutions: ["Portal do aluno", "Aulas online", "Chatbot WhatsApp", "Sistema de matrículas", "LMS"], category: "servicos" },
  { id: "gym", name: "Academias", emoji: "🏋️", image: gym, solutions: ["App de treinos", "Check-in digital", "Chatbot WhatsApp", "Planos online", "Dashboard de métricas"], category: "saude" },
  { id: "aesthetics", name: "Esteticistas", emoji: "💅", image: aesthetics, solutions: ["Agendamento online", "Portfólio de serviços", "Chatbot WhatsApp", "CRM de clientes", "E-commerce"], category: "beleza" },
  { id: "doctor", name: "Médicos", emoji: "🩺", image: doctor, solutions: ["Agendamento online", "Prontuário eletrônico", "Chatbot WhatsApp", "Telemedicina", "Portal do paciente"], category: "saude" },
  { id: "dentist", name: "Dentistas", emoji: "😬", image: dentist, solutions: ["Agendamento online", "Orçamentos digitais", "Chatbot WhatsApp", "Lembretes automáticos", "Portal do paciente"], category: "saude" },
  { id: "beauty-salon", name: "Salão de Beleza", emoji: "✂️", image: beautySalon, solutions: ["Agendamento online", "Catálogo de serviços", "Chatbot WhatsApp", "Programa de fidelidade", "E-commerce"], externalLink: "https://wonder-salon-app.lovable.app/", category: "beleza" },
  { id: "beauty-salon-2", name: "Salão de Beleza 2", emoji: "💇‍♀️", image: beautySalon2, solutions: ["Agendamento online", "Catálogo de serviços", "Chatbot WhatsApp", "Programa de fidelidade", "E-commerce"], externalLink: "https://beauty-blossom-dash.lovable.app/", category: "beleza" },
  { id: "barbershop", name: "Barbearia Nait", emoji: "💈", image: barbershop, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://barb-nait-zen.lovable.app/", category: "beleza" },
  { id: "barbershop-2", name: "Agendamento Barbearia", emoji: "💈", image: barbershop3, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://cutcorner-app.lovable.app", category: "beleza" },
  { id: "barbershop-pro", name: "Barbearia Pro", emoji: "💈", image: barbershopPro, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Dashboard de gestão"], externalLink: "https://barbearia-pro-joy.lovable.app/", category: "beleza" },
  { id: "barbershop-3", name: "Barbearia", emoji: "💈", image: barbershop3, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://slice-of-ease.lovable.app/", category: "beleza" },
  { id: "manicure", name: "Manicure", emoji: "💅", image: manicure, solutions: ["Agendamento online", "Catálogo de unhas", "Chatbot WhatsApp", "Programa de fidelidade", "Portfólio digital"], externalLink: "https://glam-flow-dash.lovable.app/", category: "beleza" },
  { id: "security", name: "Contramedidas (Segurança)", emoji: "🧠", image: security, solutions: ["Site institucional", "Portal do cliente", "Chatbot WhatsApp", "Sistema de chamados", "Dashboard"], category: "servicos" },
  { id: "car-rental", name: "Locadora de Veículos", emoji: "🚙", image: carRental, solutions: ["Reservas online", "Catálogo de veículos", "Chatbot WhatsApp", "Contratos digitais", "App de gestão"], category: "automotivo" },
  { id: "equipment-rental", name: "Locadora de Equipamentos", emoji: "🧱", image: equipmentRental, solutions: ["Catálogo online", "Reservas", "Chatbot WhatsApp", "Contratos digitais", "Gestão de estoque"], category: "servicos" },
  { id: "hotel", name: "Hotéis e Pousadas", emoji: "🏨", image: hotel, solutions: ["Motor de reservas", "Channel manager", "Chatbot WhatsApp", "Check-in digital", "Portal do hóspede"], category: "hospedagem" },
  { id: "airbnb", name: "Proprietários de Airbnb", emoji: "🏡", image: airbnb, solutions: ["Site de reservas", "Gestão de propriedades", "Chatbot WhatsApp", "Automações", "Dashboard"], category: "hospedagem" },
  { id: "insurance", name: "Seguradoras", emoji: "🛡️", image: insurance, solutions: ["Portal do segurado", "Cotação online", "Chatbot WhatsApp", "Gestão de sinistros", "CRM"], category: "servicos" },
  { id: "florist", name: "Floriculturas", emoji: "🌸", image: florist, solutions: ["E-commerce", "Delivery app", "Chatbot WhatsApp", "Catálogo digital", "Sistema de assinaturas"], category: "servicos" },
  { id: "dispatch", name: "Despachantes", emoji: "🧾", image: dispatch, solutions: ["Portal do cliente", "Acompanhamento de processos", "Chatbot WhatsApp", "Documentos digitais", "CRM"], category: "servicos" },
  { id: "beverage", name: "Distribuidora de Bebidas", emoji: "🍻", image: beverage, solutions: ["E-commerce B2B", "App de pedidos", "Chatbot WhatsApp", "Rota de entrega", "Gestão de estoque"], category: "alimentacao" },
  { id: "infoproducer", name: "Infoprodutores", emoji: "💻", image: infoproducer, solutions: ["Área de membros", "Landing pages", "Chatbot WhatsApp", "Funil de vendas", "Plataforma de cursos"], category: "tech" },
  { id: "lawyer", name: "Advogados", emoji: "⚖️", image: lawyer, solutions: ["Site institucional", "Portal do cliente", "Chatbot WhatsApp", "Gestão de processos", "Agendamento"], category: "servicos" },
  { id: "buffet", name: "Buffets", emoji: "🎂", image: buffet, solutions: ["Catálogo de eventos", "Orçamentos online", "Chatbot WhatsApp", "Galeria de fotos", "CRM"], category: "alimentacao" },
  { id: "psychologist", name: "Psicólogos", emoji: "🧠", image: psychologist, solutions: ["Agendamento online", "Sessões online", "Chatbot WhatsApp", "Portal do paciente", "Prontuário digital"], category: "saude" },
  { id: "car-wash", name: "Lava Jato", emoji: "🚿", image: carWash, solutions: ["Agendamento online", "Planos de assinatura", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://comendadorr.lovable.app/", category: "automotivo" },
  { id: "pizzeria", name: "Pizzaria", emoji: "🍕", image: pizzeria, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "Programa de fidelidade"], externalLink: "https://pizza-parade-frontend.lovable.app/", category: "alimentacao" },
  { id: "pizzeria-2", name: "Pizzaria 2", emoji: "🍕", image: pizzeria, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "Programa de fidelidade"], externalLink: "https://blade-and-style.lovable.app/", category: "alimentacao" },
  { id: "bakery", name: "Padaria KRYA", emoji: "🥖", image: bakery, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "E-commerce"], externalLink: "https://fresh-bake-connect.lovable.app/", category: "alimentacao" },
  { id: "chatbot", name: "Bot KRYA", emoji: "🤖", image: chatbot, solutions: ["Chatbot inteligente", "Atendimento automatizado", "Integração WhatsApp", "Dashboard de métricas", "IA conversacional"], externalLink: "https://krya-support-buddy.lovable.app/", category: "tech" },
  { id: "broker", name: "Corretor", emoji: "🏢", image: broker, solutions: ["CRM de clientes", "Portal de imóveis", "Chatbot WhatsApp", "Gestão de leads", "Agendamento de visitas"], externalLink: "https://krya-shield-pro.lovable.app/", category: "imoveis" },
  { id: "project-mgmt", name: "Gestão de Projetos", emoji: "📊", image: projectMgmt, solutions: ["Kanban board", "Dashboard de projetos", "Gestão de tarefas", "Relatórios automáticos", "Colaboração em equipe"], externalLink: "https://turn-flow-hub.lovable.app/", category: "tech" },
  { id: "divino-religious", name: "Divino - Artigos Religiosos", emoji: "✝️", image: divinoReligious, solutions: ["E-commerce", "Catálogo digital", "Chatbot WhatsApp", "Pagamento online", "Gestão de pedidos"], externalLink: "https://fenixsistemasia.com.br/demo/divino-oh4yr3", category: "servicos" },
  { id: "fa-imobiliaria", name: "FA Escritório Imobiliário", emoji: "🏢", image: faImobiliaria, solutions: ["Portal de imóveis", "CRM imobiliário", "Chatbot WhatsApp", "Gestão de leads", "Landing page"], externalLink: "https://fenixsistemasia.com.br/demo/fa-escritorio-imobiliario-w6x0o0", category: "imoveis" },
  { id: "pesque-pague-flow", name: "Pesque e Pague - Sistema de Reservas", emoji: "🎣", image: pesquePague, solutions: ["Sistema de reservas", "Gestão de pesqueiros", "Chatbot WhatsApp", "Controle de pescaria", "Dashboard"], externalLink: "https://pesque-ped-flow.lovable.app/", category: "servicos" },
  { id: "pesque-pague-mansao", name: "Pesque e Pague Mansão dos Coqueiros", emoji: "🌴", image: pesquePagueMansao, solutions: ["Site institucional", "Reservas online", "Chatbot WhatsApp", "Cardápio digital", "Eventos"], externalLink: "https://fenixsistemasia.com.br/demo/pesque-e-pague-mansao-dos-coqueiros-k5kj3y", category: "servicos" },
  { id: "jn-manutencao", name: "JN Manutenções Residenciais", emoji: "🔧", image: jnManutencao, solutions: ["Landing page", "Orçamento online", "Chatbot WhatsApp", "Galeria de serviços", "Agendamento"], externalLink: "https://jn-manutencaos.lovable.app/", category: "construcao" },
  { id: "ricardo-reforma", name: "Ricardo Reformando", emoji: "🏗️", image: ricardoReforma, solutions: ["Landing page", "Portfólio de obras", "Chatbot WhatsApp", "Orçamento online", "Antes e depois"], externalLink: "https://ricardo-reformando-magico.lovable.app/", category: "construcao" },
];

const PortfolioCard = ({ segment, index, onClick }: { segment: BusinessSegment; index: number; onClick: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.03 }}
    className="group"
  >
    <div
      onClick={onClick}
      className="cursor-pointer rounded-2xl border border-border/40 bg-card/60 backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_hsl(145_80%_42%/0.12),0_8px_32px_rgba(0,0,0,0.4)] hover:bg-card/80"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={segment.image}
          alt={segment.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-80" />
        
        {/* Emoji badge */}
        <div className="absolute top-3 left-3">
          <div className="w-9 h-9 rounded-xl bg-background/70 backdrop-blur-sm border border-border/50 flex items-center justify-center text-lg shadow-lg">
            {segment.emoji}
          </div>
        </div>

        {/* Demo badge */}
        {segment.externalLink && (
          <div className="absolute top-3 right-3">
            <div className="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm flex items-center gap-1 text-[10px] font-semibold text-primary uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Live
            </div>
          </div>
        )}

        {/* Bottom name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="font-heading font-bold text-sm text-foreground leading-tight drop-shadow-lg">
            {segment.name}
          </h3>
        </div>
      </div>

      {/* Tags */}
      <div className="p-3 pt-2">
        <div className="flex flex-wrap gap-1 mb-3">
          {segment.solutions.slice(0, 3).map((s, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
            >
              {s}
            </span>
          ))}
          {segment.solutions.length > 3 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
              +{segment.solutions.length - 3}
            </span>
          )}
        </div>

        {/* Action */}
        {segment.externalLink ? (
          <a
            href={segment.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-metallic-3d flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide"
          >
            <ExternalLink className="w-3 h-3" />
            Ver Demo
          </a>
        ) : (
          <button
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-semibold border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            Ver detalhes
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const [selectedSegment, setSelectedSegment] = useState<BusinessSegment | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSegments = useMemo(() => {
    const filtered = activeCategory === "all" ? segments : segments.filter((s) => s.category === activeCategory);
    // Sort: demo (externalLink) cards first
    return [...filtered].sort((a, b) => {
      if (a.externalLink && !b.externalLink) return -1;
      if (!a.externalLink && b.externalLink) return 1;
      return 0;
    });
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pb-16">
      {/* Global starfield */}
      <StarfieldBackground />
      <LanguageSwitcher />

      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[150px]" style={{ animationDelay: "1s" }} />
      </div>

      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-border/20 bg-background/60 backdrop-blur-xl">
        <div className="section-container flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full border border-primary/40 flex items-center justify-center overflow-hidden bg-card/50">
              <img src={kryaLogo} alt="KRYA" className="w-6 h-6 object-contain" />
            </div>
            <span className="font-heading font-bold text-sm text-primary hidden sm:block">KRYA</span>
          </Link>
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground hover:text-primary">
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.015)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

        <div className="relative z-10 section-container text-center">
          {/* Chip */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">Portfólio de Projetos</span>
          </motion.div>

          <motion.h1
            className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Projetos que{" "}
            <span className="text-primary drop-shadow-[0_0_30px_hsl(145_80%_42%/0.5)]">
              transformam
            </span>
            <br />
            negócios
          </motion.h1>

          <motion.p
            className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Conheça as soluções digitais que criamos para diversos segmentos. Cada projeto é feito sob medida.
          </motion.p>

          {/* Stats inline */}
          <motion.div
            className="flex items-center justify-center gap-6 sm:gap-10"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {[
              { value: `${segments.length}+`, label: "Projetos" },
              { value: "15+", label: "Segmentos" },
              { value: "100%", label: "Customizados" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-primary drop-shadow-[0_0_15px_hsl(145_80%_42%/0.4)] font-heading">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Neon divider */}
        <div className="absolute bottom-0 left-0 right-0 neon-line-animated" />
      </section>

      {/* Category filter */}
      <section className="relative z-10 py-4 border-b border-border/20 bg-background/40 backdrop-blur-md sticky top-[52px] sm:top-[53px]">
        <div className="section-container">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? "bg-primary/15 border-primary/50 text-primary shadow-[0_0_15px_hsl(145_80%_42%/0.15)]"
                    : "border-border/30 text-muted-foreground hover:border-primary/30 hover:text-foreground bg-card/30"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="relative py-10 sm:py-16">
        <div className="section-container relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
            >
              {filteredSegments.map((segment, index) => (
                <PortfolioCard
                  key={segment.id}
                  segment={segment}
                  index={index}
                  onClick={() => setSelectedSegment(segment)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredSegments.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              Nenhum projeto encontrado nesta categoria.
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/8 rounded-full blur-[150px]" />
        </div>
        <div className="section-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-4 text-xs text-primary font-medium">
              ⚡ Pronto para começar?
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
              Quer um projeto{" "}
              <span className="text-primary drop-shadow-[0_0_15px_hsl(145_80%_42%/0.4)]">
                como esses?
              </span>
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Entre em contato e transforme sua ideia em realidade digital
            </p>
            <a
              href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20portf%C3%B3lio%20KRYA%20e%20gostaria%20de%20um%20or%C3%A7amento"
              target="_blank"
              rel="noopener noreferrer"
            >
              <RayBorder>
                <Button
                  size="lg"
                  className="w-full sm:w-auto px-10 !bg-primary hover:!bg-primary/90 text-primary-foreground font-bold text-sm rounded-xl py-5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-2">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Solicitar Orçamento
                </Button>
              </RayBorder>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedSegment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-2xl"
            onClick={() => setSelectedSegment(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-3xl border border-border/40 bg-card/90 backdrop-blur-xl overflow-hidden shadow-2xl shadow-primary/10">
                {/* Image */}
                <div className="aspect-video relative">
                  <img
                    src={selectedSegment.image}
                    alt={selectedSegment.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-transparent" />
                  <button
                    onClick={() => setSelectedSegment(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/60 hover:bg-background/80 backdrop-blur-sm border border-border/50 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-6">
                    <span className="text-4xl mb-1 block drop-shadow-lg">{selectedSegment.emoji}</span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground drop-shadow-lg">
                      {selectedSegment.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-primary">
                    Soluções disponíveis
                  </h4>
                  <ul className="space-y-2.5 mb-6">
                    {selectedSegment.solutions.map((solution, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center gap-3 text-foreground"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.06 }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(145_80%_42%/0.6)]" />
                        <span className="text-sm">{solution}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex gap-3">
                    {selectedSegment.externalLink && (
                      <a
                        href={selectedSegment.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <button className="btn-metallic-3d w-full rounded-xl py-3 px-4 font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          Ver Demo
                        </button>
                      </a>
                    )}
                    <a
                      href="https://wa.me/5561993086986?text=Ol%C3%A1%20gostaria%20de%20um%20or%C3%A7amento"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl py-5">
                        Orçamento
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
      <BottomNav />
    </main>
  );
};

export default Portfolio;
