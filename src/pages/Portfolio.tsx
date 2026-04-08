import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, X, Sparkles, Zap, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
import kryaLogo from "@/assets/krya-logo.png";

interface BusinessSegment {
  id: string;
  name: string;
  emoji: string;
  image: string;
  solutions: string[];
  externalLink?: string;
}

const segments: BusinessSegment[] = [
  { id: "car-dealership", name: "Lojas de Carros e Motos", emoji: "🚗", image: carDealership, solutions: ["Site institucional", "Catálogo de veículos", "Chatbot WhatsApp", "Sistema de agendamento", "Landing page"] },
  { id: "mechanic-shop", name: "Oficinas Mecânicas", emoji: "🧰", image: mechanicShop, solutions: ["Site institucional", "Sistema de orçamentos", "Chatbot WhatsApp", "Agendamento online", "Dashboard de gestão"] },
  { id: "real-estate", name: "Imobiliárias", emoji: "🏠", image: realEstate, solutions: ["Portal de imóveis", "CRM imobiliário", "Chatbot WhatsApp", "Tour virtual", "Landing page"] },
  { id: "pet-shop", name: "Pet Shop", emoji: "🐶", image: petShop, solutions: ["E-commerce", "Sistema de banho e tosa", "Chatbot WhatsApp", "Programa de fidelidade", "Delivery app"] },
  { id: "restaurant", name: "Restaurantes", emoji: "🍽️", image: restaurant, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Reservas online", "Delivery app"] },
  { id: "pharmacy", name: "Farmácias", emoji: "💊", image: pharmacy, solutions: ["E-commerce", "Sistema de delivery", "Chatbot WhatsApp", "Programa de descontos", "Gestão de estoque"] },
  { id: "language-school", name: "Escolas de Idiomas", emoji: "🏫", image: languageSchool, solutions: ["Portal do aluno", "Aulas online", "Chatbot WhatsApp", "Sistema de matrículas", "LMS"] },
  { id: "gym", name: "Academias", emoji: "🏋️", image: gym, solutions: ["App de treinos", "Check-in digital", "Chatbot WhatsApp", "Planos online", "Dashboard de métricas"] },
  { id: "aesthetics", name: "Esteticistas", emoji: "💅", image: aesthetics, solutions: ["Agendamento online", "Portfólio de serviços", "Chatbot WhatsApp", "CRM de clientes", "E-commerce"] },
  { id: "doctor", name: "Médicos", emoji: "🩺", image: doctor, solutions: ["Agendamento online", "Prontuário eletrônico", "Chatbot WhatsApp", "Telemedicina", "Portal do paciente"] },
  { id: "dentist", name: "Dentistas", emoji: "😬", image: dentist, solutions: ["Agendamento online", "Orçamentos digitais", "Chatbot WhatsApp", "Lembretes automáticos", "Portal do paciente"] },
  { id: "beauty-salon", name: "Salão de Beleza", emoji: "✂️", image: beautySalon, solutions: ["Agendamento online", "Catálogo de serviços", "Chatbot WhatsApp", "Programa de fidelidade", "E-commerce"], externalLink: "https://wonder-salon-app.lovable.app/" },
  { id: "beauty-salon-2", name: "Salão de Beleza 2", emoji: "💇‍♀️", image: beautySalon2, solutions: ["Agendamento online", "Catálogo de serviços", "Chatbot WhatsApp", "Programa de fidelidade", "E-commerce"], externalLink: "https://beauty-blossom-dash.lovable.app/" },
  { id: "barbershop", name: "Barbearia Nait", emoji: "💈", image: barbershop, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://barb-nait-zen.lovable.app/" },
  { id: "barbershop-2", name: "Agendamento Barbearia", emoji: "💈", image: barbershop3, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://cutcorner-app.lovable.app" },
  { id: "barbershop-pro", name: "Barbearia Pro", emoji: "💈", image: barbershopPro, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Dashboard de gestão"], externalLink: "https://barbearia-pro-joy.lovable.app/" },
  { id: "barbershop-3", name: "Barbearia", emoji: "💈", image: barbershop3, solutions: ["Agendamento online", "Catálogo de cortes", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://slice-of-ease.lovable.app/" },
  { id: "manicure", name: "Manicure", emoji: "💅", image: manicure, solutions: ["Agendamento online", "Catálogo de unhas", "Chatbot WhatsApp", "Programa de fidelidade", "Portfólio digital"], externalLink: "https://glam-flow-dash.lovable.app/" },
  { id: "security", name: "Contramedidas (Segurança)", emoji: "🧠", image: security, solutions: ["Site institucional", "Portal do cliente", "Chatbot WhatsApp", "Sistema de chamados", "Dashboard"] },
  { id: "car-rental", name: "Locadora de Veículos", emoji: "🚙", image: carRental, solutions: ["Reservas online", "Catálogo de veículos", "Chatbot WhatsApp", "Contratos digitais", "App de gestão"] },
  { id: "equipment-rental", name: "Locadora de Equipamentos", emoji: "🧱", image: equipmentRental, solutions: ["Catálogo online", "Reservas", "Chatbot WhatsApp", "Contratos digitais", "Gestão de estoque"] },
  { id: "hotel", name: "Hotéis e Pousadas", emoji: "🏨", image: hotel, solutions: ["Motor de reservas", "Channel manager", "Chatbot WhatsApp", "Check-in digital", "Portal do hóspede"] },
  { id: "airbnb", name: "Proprietários de Airbnb", emoji: "🏡", image: airbnb, solutions: ["Site de reservas", "Gestão de propriedades", "Chatbot WhatsApp", "Automações", "Dashboard"] },
  { id: "insurance", name: "Seguradoras", emoji: "🛡️", image: insurance, solutions: ["Portal do segurado", "Cotação online", "Chatbot WhatsApp", "Gestão de sinistros", "CRM"] },
  { id: "florist", name: "Floriculturas", emoji: "🌸", image: florist, solutions: ["E-commerce", "Delivery app", "Chatbot WhatsApp", "Catálogo digital", "Sistema de assinaturas"] },
  { id: "dispatch", name: "Despachantes", emoji: "🧾", image: dispatch, solutions: ["Portal do cliente", "Acompanhamento de processos", "Chatbot WhatsApp", "Documentos digitais", "CRM"] },
  { id: "beverage", name: "Distribuidora de Bebidas", emoji: "🍻", image: beverage, solutions: ["E-commerce B2B", "App de pedidos", "Chatbot WhatsApp", "Rota de entrega", "Gestão de estoque"] },
  { id: "infoproducer", name: "Infoprodutores", emoji: "💻", image: infoproducer, solutions: ["Área de membros", "Landing pages", "Chatbot WhatsApp", "Funil de vendas", "Plataforma de cursos"] },
  { id: "lawyer", name: "Advogados", emoji: "⚖️", image: lawyer, solutions: ["Site institucional", "Portal do cliente", "Chatbot WhatsApp", "Gestão de processos", "Agendamento"] },
  { id: "buffet", name: "Buffets", emoji: "🎂", image: buffet, solutions: ["Catálogo de eventos", "Orçamentos online", "Chatbot WhatsApp", "Galeria de fotos", "CRM"] },
  { id: "psychologist", name: "Psicólogos", emoji: "🧠", image: psychologist, solutions: ["Agendamento online", "Sessões online", "Chatbot WhatsApp", "Portal do paciente", "Prontuário digital"] },
  { id: "car-wash", name: "Lava Jato", emoji: "🚿", image: carWash, solutions: ["Agendamento online", "Planos de assinatura", "Chatbot WhatsApp", "Programa de fidelidade", "Sistema de filas"], externalLink: "https://comendadorr.lovable.app/" },
  { id: "pizzeria", name: "Pizzaria", emoji: "🍕", image: pizzeria, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "Programa de fidelidade"], externalLink: "https://pizza-parade-frontend.lovable.app/" },
  { id: "pizzeria-2", name: "Pizzaria 2", emoji: "🍕", image: pizzeria, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "Programa de fidelidade"], externalLink: "https://blade-and-style.lovable.app/" },
  { id: "bakery", name: "Padaria KRYA", emoji: "🥖", image: bakery, solutions: ["Cardápio digital", "Sistema de pedidos", "Chatbot WhatsApp", "Delivery app", "E-commerce"], externalLink: "https://fresh-bake-connect.lovable.app/" },
  { id: "chatbot", name: "Bot KRYA", emoji: "🤖", image: chatbot, solutions: ["Chatbot inteligente", "Atendimento automatizado", "Integração WhatsApp", "Dashboard de métricas", "IA conversacional"], externalLink: "https://krya-support-buddy.lovable.app/" },
  { id: "broker", name: "Corretor", emoji: "🏢", image: broker, solutions: ["CRM de clientes", "Portal de imóveis", "Chatbot WhatsApp", "Gestão de leads", "Agendamento de visitas"], externalLink: "https://krya-shield-pro.lovable.app/" },
  { id: "project-mgmt", name: "Gestão de Projetos", emoji: "📊", image: projectMgmt, solutions: ["Kanban board", "Dashboard de projetos", "Gestão de tarefas", "Relatórios automáticos", "Colaboração em equipe"], externalLink: "https://turn-flow-hub.lovable.app/" },
];
const Portfolio = () => {
  const [selectedSegment, setSelectedSegment] = useState<BusinessSegment | null>(null);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Futuristic Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Main gradient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/20 rounded-full blur-[150px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="section-container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={kryaLogo} alt="KRYA" className="h-8 w-auto" />
          </Link>
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Voltar</span>
          </Link>
        </div>
      </header>


      {/* Solutions by Segment */}
      <section id="solucoes" className="relative py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Soluções por <span className="text-primary">Segmento</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Clique em um segmento para ver as soluções disponíveis
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {segments.map((segment, index) => (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                onClick={() => setSelectedSegment(segment)}
                className="group cursor-pointer relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 hover:bg-card/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={segment.image} 
                    alt={segment.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  <div className="absolute top-3 left-3 text-2xl">{segment.emoji}</div>
                </div>
                <div className="relative p-4">
                  <h3 className="font-heading font-semibold text-sm mb-1 group-hover:text-primary transition-colors line-clamp-1">
                    {segment.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">
                    {segment.solutions.length} soluções
                  </p>
                  {segment.externalLink ? (
                    <a 
                      href={segment.externalLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full text-xs border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        Ver site
                      </Button>
                    </a>
                  ) : (
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full text-xs border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSegment(segment);
                      }}
                    >
                      Ver site
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedSegment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
            onClick={() => setSelectedSegment(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-card border border-border/50 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gradient glow behind modal */}
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-3xl -z-10" />
              
              <div className="aspect-video relative">
                <img 
                  src={selectedSegment.image} 
                  alt={selectedSegment.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                <button
                  onClick={() => setSelectedSegment(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background border border-border/50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="text-4xl mb-2 block">{selectedSegment.emoji}</span>
                  <h3 className="font-heading text-2xl font-bold text-foreground">{selectedSegment.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-sm font-semibold mb-4 text-primary">Soluções disponíveis:</h4>
                <ul className="space-y-3 mb-6">
                  {selectedSegment.solutions.map((solution, index) => (
                    <li key={index} className="flex items-center gap-3 text-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary glow-primary" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl glow-primary transition-all hover:glow-intense">
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative py-12 border-t border-border/50">
        <div className="section-container text-center">
          <img src={kryaLogo} alt="KRYA" className="h-8 w-auto mx-auto mb-4 opacity-60" />
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} KRYA. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Portfolio;
