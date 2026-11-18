import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, ExternalLink, Filter } from "lucide-react";
import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import AuroraBackground from "@/components/AuroraBackground";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import PortfolioCard3D from "@/components/PortfolioCard3D";
import AnimatedText from "@/components/AnimatedText";
import ServiceArtwork from "@/components/ServiceArtwork";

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
import cidaclubChurrasqueira from "@/assets/portfolio/cidaclub-churrasqueira.jpg";
import verdurao from "@/assets/portfolio/verdurao.jpg";
import salaoClique from "@/assets/portfolio/salao-clique.jpg";
import imobilisria from "@/assets/portfolio/imobilisria.jpg";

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
  { id: "cidaclub-churrasqueira", name: "Cida Club Churrasqueira", emoji: "🥩", image: cidaclubChurrasqueira, solutions: ["Reservas online", "Cardápio digital", "Chatbot WhatsApp", "Galeria de eventos", "Sistema de pedidos"], externalLink: "https://cidaclub-app.lovable.app/", category: "alimentacao" },
  { id: "verdurao", name: "Verdurão", emoji: "🥬", image: verdurao, solutions: ["E-commerce de hortifruti", "Catálogo digital", "Chatbot WhatsApp", "Pedidos online", "Delivery"], externalLink: "https://verdura-cidrox.lovable.app/", category: "alimentacao" },
  { id: "salao-clique", name: "Salão Clique", emoji: "💇", image: salaoClique, solutions: ["Site institucional", "Agendamento online", "Catálogo de serviços", "Branding premium", "Integração WhatsApp"], externalLink: "https://multi-media-narrate.lovable.app/", category: "servicos" },
  { id: "jn-manutencao", name: "JN Manutenções Residenciais", emoji: "🔧", image: jnManutencao, solutions: ["Landing page", "Orçamento online", "Chatbot WhatsApp", "Galeria de serviços", "Agendamento"], externalLink: "https://jn-manutencaos.lovable.app/", category: "construcao" },
  { id: "ricardo-reforma", name: "Ricardo Reformando", emoji: "🏗️", image: ricardoReforma, solutions: ["Landing page", "Portfólio de obras", "Chatbot WhatsApp", "Orçamento online", "Antes e depois"], externalLink: "https://ricardo-reformando-magico.lovable.app/", category: "construcao" },
  { id: "imobilisria", name: "Imobilisria - Portal Premium", emoji: "🏠", image: imobilisria, solutions: ["Portal de imóveis", "CRM imobiliário", "Chatbot WhatsApp", "Tour virtual", "Gestão de leads"], externalLink: "https://imobilisria.lovable.app/", category: "imoveis" },
];

const Portfolio = () => {
  const [selectedSegment, setSelectedSegment] = useState<BusinessSegment | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredSegments = useMemo(() => {
    const filtered = activeCategory === "all" ? segments : segments.filter(s => s.category === activeCategory);
    return [...filtered].sort((a, b) => Number(Boolean(b.externalLink)) - Number(Boolean(a.externalLink)));
  }, [activeCategory]);
  const liveDemos = segments.filter(s => s.externalLink).length;

  return <main className="master-portfolio min-h-screen bg-background relative pb-16">
    <AuroraBackground /><StarfieldBackground />
    <section className="portfolio-lead py-12 sm:py-20">
      <ServiceArtwork />
      <div className="section-container relative z-10">
        <div className="flex justify-between items-center border-b border-border pb-5 mb-8"><span className="type-label text-gold">KRYA / Portfólio</span><span className="type-mono text-muted-foreground">{String(liveDemos).padStart(2, "0")} demos ao vivo</span></div>
        <motion.h1 initial={false} animate={{ opacity: 1 }} className="max-w-4xl"><AnimatedText text="Portfólio KRYA." animation="cyber" /><br /><em className="font-editorial text-mineral"><AnimatedText text="Ideias em movimento." animation="scan" delay={.1} /></em></motion.h1>
        <div className="flex flex-col sm:flex-row justify-between gap-8 mt-8"><p className="type-body-lg text-muted-foreground max-w-xl">Cada projeto é uma obra sob medida. Explore demos ao vivo e veja a KRYA em ação.</p><div className="flex gap-8"><div><span className="type-h2 text-foreground">{segments.length}</span><p className="type-caption">Projetos e soluções</p></div><div><span className="type-h2 text-gold">{liveDemos}</span><p className="type-caption">Demos ao vivo</p></div></div></div>
      </div>
    </section>
    <section className="py-6 border-b border-border bg-background/95">
      <div className="section-container"><div className="flex items-center gap-2 mb-4"><Filter className="h-4 w-4 text-mineral" /><span className="type-label text-muted-foreground">Categorias</span></div><div className="master-filters portfolio-filters" role="group" aria-label="Filtrar portfólio">{categories.map(cat => <Button key={cat.id} variant="ghost" size="sm" aria-pressed={activeCategory === cat.id} onClick={() => setActiveCategory(cat.id)}>{cat.label}</Button>)}</div></div>
    </section>
    <section className="py-8 sm:py-12"><div className="section-container"><div className="flex justify-between mb-6"><span className="type-label text-muted-foreground">{categories.find(c => c.id === activeCategory)?.label}</span><span className="type-caption" role="status">{filteredSegments.length} projetos</span></div><motion.div key={activeCategory} initial={{ opacity: .6, clipPath: "inset(0 0 1% 0)" }} animate={{ opacity: 1, clipPath: "inset(0)" }} transition={{ duration: .2 }} className="portfolio-exhibit grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">{filteredSegments.map((segment,index) => <PortfolioCard3D key={segment.id} segment={segment} index={index} featured={index === 0} onClick={() => setSelectedSegment(segment)} />)}</motion.div></div></section>
    <section className="py-12 sm:py-20 border-y border-border"><div className="section-container flex flex-col sm:flex-row gap-8 items-start sm:items-center justify-between"><div><span className="type-label text-gold">Seu próximo projeto</span><h2 className="type-h1 mt-4">Vamos criar algo<br /><em className="font-editorial text-gold">extraordinário?</em></h2></div><Button asChild size="xl"><a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20portf%C3%B3lio%20KRYA%20e%20gostaria%20de%20um%20or%C3%A7amento" target="_blank" rel="noopener noreferrer">Solicitar Orçamento <ArrowUpRight /></a></Button></div></section>
    <Dialog open={Boolean(selectedSegment)} onOpenChange={open => { if (!open) setSelectedSegment(null); }}>
      <DialogContent className="portfolio-dialog p-0 gap-0">
        {selectedSegment && <><img src={selectedSegment.image} alt={selectedSegment.name} width={800} height={500} className="w-full aspect-video object-cover" /><div className="p-6"><DialogTitle className="type-h3">{selectedSegment.name}</DialogTitle><DialogDescription className="mt-2 mb-6">Soluções disponíveis para este segmento</DialogDescription><ul className="space-y-3 mb-6">{selectedSegment.solutions.map(solution => <li key={solution} className="flex items-start gap-3 text-sm"><Check className="h-4 w-4 text-gold shrink-0" />{solution}</li>)}</ul><div className="flex flex-wrap gap-3">{selectedSegment.externalLink && <Button asChild className="flex-1"><a href={selectedSegment.externalLink} target="_blank" rel="noopener noreferrer"><ExternalLink /> Ver Demo</a></Button>}<Button asChild variant="outline" className="flex-1"><a href="https://wa.me/5561993086986?text=Ol%C3%A1%20gostaria%20de%20um%20or%C3%A7amento" target="_blank" rel="noopener noreferrer">Orçamento <ArrowUpRight /></a></Button></div></div></>}
      </DialogContent>
    </Dialog>
    <Footer /><WhatsAppButton /><BottomNav />
  </main>;
};

export default Portfolio;
