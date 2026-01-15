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
  Bot
} from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { CircuitLines, CornerBrackets, GlitchText } from "./TechEffects";

const Services = () => {
  const services = [
    { icon: FileCode2, name: "SaaS (PRD) profissional" },
    { icon: Target, name: "Landing pages que convertem" },
    { icon: Layers, name: "Páginas de captura eficientes" },
    { icon: Globe, name: "Sites institucionais completos" },
    { icon: LayoutDashboard, name: "Sites One Page modernos" },
    { icon: ShoppingCart, name: "Lojas virtuais integradas" },
    { icon: Smartphone, name: "Apps mobile (iOS/Android)" },
    { icon: Store, name: "Marketplaces complexos" },
    { icon: LayoutDashboard, name: "Dashboards analíticos" },
    { icon: Bot, name: "Chatbots inteligentes" },
    { icon: Video, name: "Vídeos promocionais" },
    { icon: Mic, name: "Locução profissional" },
  ];

  return (
    <section id="servicos" className="py-20 sm:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Circuit background */}
      <CircuitLines className="opacity-10" />
      
      {/* Tech grid */}
      <div className="absolute inset-0 tech-grid" />
      
      {/* Animated scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-horizontal" style={{ animationDuration: '8s' }} />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block animate-flicker">
            Autoridade Total
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            A KRYA
            <GlitchText className="text-gradient text-glow"> domina:</GlitchText>
          </h2>
          <p className="text-lg text-muted-foreground">
            Poucas agências conseguem entregar tudo isso dentro de um único pipeline. Nós conseguimos — e esse é o diferencial que te faz crescer sem dor de cabeça.
          </p>
        </ScrollReveal>

        {/* Services grid with tech cards */}
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.05}>
          {services.map((service, index) => (
            <StaggerItem key={index} variant="scale">
              <div className="group relative p-6 rounded-2xl bg-card/50 border border-border hover:border-primary/50 hover:bg-card transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full card-holographic">
                <CornerBrackets className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 group-hover:animate-neon-pulse">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-sm sm:text-base group-hover:text-glow transition-all duration-300">{service.name}</h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Services;
