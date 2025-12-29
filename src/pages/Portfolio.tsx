import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, X, Sparkles, Zap, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Import images
import carDealership from "@/assets/portfolio/car-dealership.jpg";
import mechanicShop from "@/assets/portfolio/mechanic-shop.jpg";
import realEstate from "@/assets/portfolio/real-estate.jpg";
import petShop from "@/assets/portfolio/pet-shop.jpg";
import restaurant from "@/assets/portfolio/restaurant.jpg";
import pharmacy from "@/assets/portfolio/pharmacy.jpg";
import languageSchool from "@/assets/portfolio/language-school.jpg";
import gym from "@/assets/portfolio/gym.jpg";
import aesthetics from "@/assets/portfolio/aesthetics.jpg";
import doctor from "@/assets/portfolio/doctor.jpg";
import dentist from "@/assets/portfolio/dentist.jpg";
import beautySalon from "@/assets/portfolio/beauty-salon.jpg";
import security from "@/assets/portfolio/security.jpg";
import carRental from "@/assets/portfolio/car-rental.jpg";
import equipmentRental from "@/assets/portfolio/equipment-rental.jpg";
import hotel from "@/assets/portfolio/hotel.jpg";
import airbnb from "@/assets/portfolio/airbnb.jpg";
import insurance from "@/assets/portfolio/insurance.jpg";
import florist from "@/assets/portfolio/florist.jpg";
import dispatch from "@/assets/portfolio/dispatch.jpg";
import beverage from "@/assets/portfolio/beverage.jpg";
import infoproducer from "@/assets/portfolio/infoproducer.jpg";
import lawyer from "@/assets/portfolio/lawyer.jpg";
import buffet from "@/assets/portfolio/buffet.jpg";
import psychologist from "@/assets/portfolio/psychologist.jpg";
import kryaLogo from "@/assets/krya-logo.png";

interface BusinessSegment {
  id: string;
  name: string;
  emoji: string;
  image: string;
  solutions: string[];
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
  { id: "beauty-salon", name: "Salão de Beleza", emoji: "✂️", image: beautySalon, solutions: ["Agendamento online", "Catálogo de serviços", "Chatbot WhatsApp", "Programa de fidelidade", "E-commerce"] },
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

      {/* Hero Section */}
      <section className="relative py-24 md:py-32">
        <div className="section-container relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm text-primary font-medium">Soluções Digitais</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-primary text-glow">KRYA</span>
              <br />
              <span className="text-foreground">Transformação Digital</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Sites, Micro-SaaS e Chatbots personalizados para 
              <span className="text-foreground font-medium"> impulsionar seu negócio</span>
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 justify-center mb-16"
          >
            <a href="https://contate.me/arkdiitall" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl glow-primary transition-all hover:glow-intense">
                <span>Começar Agora</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              { icon: Globe, value: "30+", label: "Segmentos" },
              { icon: Zap, value: "100+", label: "Soluções" },
              { icon: Sparkles, value: "24/7", label: "Suporte" },
            ].map((stat, index) => (
              <div 
                key={index}
                className="group relative p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="relative py-16">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative rounded-3xl overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm p-2"
          >
            {/* Window Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-background/50 text-xs text-muted-foreground">
                  krya.com.br/portfolio
                </div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {segments.slice(0, 8).map((segment, index) => (
                <motion.div
                  key={segment.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                  onClick={() => setSelectedSegment(segment)}
                  className="group cursor-pointer relative aspect-[4/3] rounded-xl overflow-hidden border border-border/30 hover:border-primary/50 transition-all duration-300"
                >
                  <img 
                    src={segment.image} 
                    alt={segment.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-xl mb-1">{segment.emoji}</div>
                    <div className="text-sm font-medium text-foreground truncate">{segment.name}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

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
                  <p className="text-xs text-muted-foreground">
                    {segment.solutions.length} soluções
                  </p>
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
