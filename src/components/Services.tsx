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
import AnimatedText from "./AnimatedText";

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
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Autoridade Total
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <AnimatedText text="A KRYA" animation="cyber" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" domina:" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Poucas agências conseguem entregar tudo isso dentro de um único pipeline. Nós conseguimos — e esse é o diferencial que te faz crescer sem dor de cabeça.
          </p>
        </ScrollReveal>

        {/* Services grid */}
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.05}>
          {services.map((service, index) => (
            <StaggerItem key={index} variant="scale">
              <div className="group p-6 rounded-2xl bg-card/50 border border-border h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-sm sm:text-base">{service.name}</h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Services;
