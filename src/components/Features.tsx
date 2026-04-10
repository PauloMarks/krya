import { 
  Cpu, Palette, Smartphone, FileText, Share2, MessageSquare, 
  Phone, BookOpen, BarChart3, Server, Zap, Headphones 
} from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";

const features = [
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    description: "Utilizamos tecnologias modernas para entregar soluções seguras, estáveis e eficientes.",
  },
  {
    icon: Palette,
    title: "Layout Personalizado",
    description: "Design exclusivo, desenvolvido de acordo com a identidade visual e os objetivos da sua marca.",
  },
  {
    icon: Smartphone,
    title: "100% Responsivo",
    description: "Layouts adaptáveis para computadores, tablets e celulares, garantindo a melhor experiência.",
  },
  {
    icon: FileText,
    title: "Orçamentos Online",
    description: "Sistema de orçamento integrado, facilitando a gestão das solicitações recebidas.",
  },
  {
    icon: Share2,
    title: "Redes Sociais",
    description: "Integração com as redes sociais da sua empresa para ampliar alcance e compartilhamento.",
  },
  {
    icon: MessageSquare,
    title: "Chat Online",
    description: "Atendimento em tempo real para comunicação rápida e eficiente com seus clientes.",
  },
  {
    icon: Phone,
    title: "Botão do WhatsApp",
    description: "Canal direto de contato via WhatsApp, tornando o atendimento mais ágil e acessível.",
  },
  {
    icon: BookOpen,
    title: "Blog Integrado",
    description: "Blog integrado para produção de conteúdo, fortalecimento da marca e autoridade.",
  },
  {
    icon: BarChart3,
    title: "Relatórios de Visitas",
    description: "Acompanhe métricas e histórico de acessos para entender o comportamento dos visitantes.",
  },
  {
    icon: Server,
    title: "Hospedagem & Domínio",
    description: "Serviço de hospedagem com servidores de alto desempenho, estabilidade e segurança.",
  },
  {
    icon: Zap,
    title: "Site Otimizado",
    description: "Páginas rápidas e otimizadas para melhor desempenho, SEO e experiência do usuário.",
  },
  {
    icon: Headphones,
    title: "Suporte Dedicado",
    description: "Suporte personalizado para correções, ajustes e orientações sempre que necessário.",
  },
];

const Features = () => {
  return (
    <section className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />
      <div className="absolute inset-0 bg-[linear-gradient(hsl(145_80%_42%/0.01)_1px,transparent_1px),linear-gradient(90deg,hsl(145_80%_42%/0.01)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="section-container relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Mais do que um site
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="Funcionalidades Completas" animation="cyber" triggerOnScroll />
            <br />
            <span className="text-gradient">
              <AnimatedText text="para o Crescimento do Seu Negócio" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.08}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={index} variant="slideUp">
                <motion.div
                  className="group p-5 sm:p-6 rounded-2xl bg-card/50 border border-border hover:border-primary/40 transition-all duration-300 h-full text-center hover:shadow-[0_0_40px_hsl(145_80%_42%/0.12),0_8px_32px_rgba(0,0,0,0.4)]"
                  whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.3 } }}
                >
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                  </motion.div>
                  <h3 className="font-heading font-semibold text-sm sm:text-base mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal delay={0.4} className="text-center mt-10 sm:mt-14">
          <a
            href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
            target="_blank"
            rel="noopener noreferrer"
          >
            <RayBorder rounded="rounded-xl">
              <motion.button
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-base sm:text-lg shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Falar com Especialista
              </motion.button>
            </RayBorder>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Features;
