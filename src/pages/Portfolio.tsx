import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MatrixBackground from "@/components/MatrixBackground";
import RayBorder from "@/components/ui/ray-border";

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

const PortfolioCard = ({ segment, index, onClick }: { segment: BusinessSegment; index: number; onClick: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.04 }}
    className="group"
  >
    <RayBorder rounded="rounded-2xl">
      <div
        onClick={onClick}
        className="cursor-pointer rounded-2xl bg-card overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_30px_hsl(145_80%_42%/0.15)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={segment.image}
            alt={segment.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-transparent" />
          <div className="absolute top-3 left-3 text-2xl drop-shadow-lg">{segment.emoji}</div>
          {segment.externalLink && (
            <div className="absolute top-3 right-3">
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center backdrop-blur-sm">
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
              </div>
            </div>
          )}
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
                className="w-full text-xs bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                variant="outline"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Ver Demo
              </Button>
            </a>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="w-full text-xs border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              Ver detalhes
            </Button>
          )}
        </div>
      </div>
    </RayBorder>
  </motion.div>
);

const Portfolio = () => {
  const [selectedSegment, setSelectedSegment] = useState<BusinessSegment | null>(null);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Hero Section with Matrix Background */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <MatrixBackground />
        
        {/* Radial glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <div className="relative z-10 section-container text-center py-12 sm:py-20">
          {/* Logo */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: -30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link to="/" className="inline-block relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 blur-2xl" />
              <img
                src={kryaLogo}
                alt="KRYA"
                className="h-20 sm:h-28 md:h-36 w-auto mx-auto relative z-10 drop-shadow-[0_0_30px_hsl(145_80%_42%/0.25)]"
              />
            </Link>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nosso{" "}
            <span className="text-primary drop-shadow-[0_0_20px_hsl(145_80%_42%/0.5)]">
              Portfólio
            </span>
          </motion.h1>

          <motion.p
            className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Projetos reais criados pela KRYA para diversos segmentos
          </motion.p>

          {/* Back button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/">
              <RayBorder rounded="rounded-xl">
                <Button variant="outline" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao site
                </Button>
              </RayBorder>
            </Link>
          </motion.div>
        </div>

        {/* Bottom neon line */}
        <div className="absolute bottom-0 left-0 right-0 neon-line-animated" />
      </section>

      {/* Stats bar */}
      <motion.div
        className="relative py-6 border-b border-border/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="section-container grid grid-cols-3 gap-4 text-center">
          {[
            { value: `${segments.length}+`, label: "Projetos" },
            { value: "15+", label: "Segmentos" },
            { value: "100%", label: "Personalizados" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-xl sm:text-2xl font-bold text-primary drop-shadow-[0_0_10px_hsl(145_80%_42%/0.4)]">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Portfolio Grid */}
      <section className="relative py-12 sm:py-20">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-heading text-xl sm:text-3xl md:text-4xl font-bold mb-3">
              Soluções por{" "}
              <span className="text-primary drop-shadow-[0_0_15px_hsl(145_80%_42%/0.4)]">
                Segmento
              </span>
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Clique em um segmento para ver as soluções disponíveis
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {segments.map((segment, index) => (
              <PortfolioCard
                key={segment.id}
                segment={segment}
                index={index}
                onClick={() => setSelectedSegment(segment)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px]" />
        </div>
        <div className="section-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-xl sm:text-2xl font-bold mb-4">
              Quer um projeto como esses?
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              Entre em contato e transforme sua ideia em realidade
            </p>
            <a
              href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20portf%C3%B3lio%20KRYA%20e%20gostaria%20de%20um%20or%C3%A7amento"
              target="_blank"
              rel="noopener noreferrer"
            >
              <RayBorder>
                <Button
                  size="lg"
                  className="!bg-gradient-to-b !from-[hsl(145,40%,22%)] !via-[hsl(145,45%,16%)] !to-[hsl(145,50%,12%)] !shadow-[0_6px_0_hsl(145_50%_8%),0_8px_25px_rgba(0,0,0,0.6),0_0_40px_hsl(145_80%_42%/0.4)]"
                >
                  <span className="flex flex-col items-center leading-tight">
                    <span className="uppercase font-black text-orange-400">⚡ Solicitar Orçamento ⚡</span>
                    <span className="text-sm font-semibold text-white/90">pelo WhatsApp</span>
                  </span>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
            onClick={() => setSelectedSegment(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <RayBorder rounded="rounded-3xl">
                <div className="bg-card rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                  <div className="aspect-video relative">
                    <img
                      src={selectedSegment.image}
                      alt={selectedSegment.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                    <button
                      onClick={() => setSelectedSegment(null)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background border border-primary/30 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-6">
                      <span className="text-4xl mb-2 block">{selectedSegment.emoji}</span>
                      <h3 className="font-heading text-2xl font-bold text-foreground">
                        {selectedSegment.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-sm font-semibold mb-4 text-primary drop-shadow-[0_0_8px_hsl(145_80%_42%/0.4)]">
                      Soluções disponíveis:
                    </h4>
                    <ul className="space-y-3 mb-6">
                      {selectedSegment.solutions.map((solution, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center gap-3 text-foreground"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08 }}
                        >
                          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(145_80%_42%/0.6)]" />
                          <span className="text-sm">{solution}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <a
                      href="https://wa.me/5561993086986?text=Ol%C3%A1%20gostaria%20de%20um%20or%C3%A7amento"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <RayBorder>
                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5 rounded-xl">
                          Solicitar Orçamento
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </RayBorder>
                    </a>
                  </div>
                </div>
              </RayBorder>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative py-10 border-t border-border/30">
        <div className="section-container text-center">
          <img src={kryaLogo} alt="KRYA" className="h-8 w-auto mx-auto mb-4 opacity-60" />
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} KRYA. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Portfolio;
