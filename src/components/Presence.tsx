import { ArrowRight, Globe, Settings, Search } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

const sections = [
  {
    icon: Globe,
    tag: "Garanta sua presença online",
    title: "Tenha um Site Profissional e Personalizado",
    paragraphs: [
      "Possuir um site profissional, atraente e bem planejado, é essencial para que o seu negócio tenha mais visibilidade e autoridade no mercado, além de atrair novos clientes e aumentar seu faturamento.",
      "Seu site será a primeira comunicação entre sua empresa e seus clientes, desta forma, ele deve estar funcional e exibir de maneira clara e apropriada os detalhes sobre seus produtos ou serviços.",
      "A KRYA é uma agência especializada na criação de sites, sistemas SaaS, apps e soluções digitais completas, criados sob medida para empresas de todos os tamanhos e segmentos.",
    ],
    highlight: "Somos apaixonados por criar e solucionar!",
  },
  {
    icon: Settings,
    tag: "Atualização simplificada",
    title: "Painel de Controle Amigável",
    paragraphs: [
      "Nossos sites e sistemas contam com um painel de controle completo e intuitivo, onde você poderá realizar a alteração do conteúdo de forma fácil e rápida.",
      "Qualquer pessoa conseguirá atualizar o site sem ter a necessidade de possuir conhecimento técnico.",
      "Através do painel, você poderá cadastrar e alterar textos, imagens, vídeos, postagens, entre outros, com praticidade e autonomia.",
    ],
  },
  {
    icon: Search,
    tag: "Seja encontrado!",
    title: "Site Otimizado para o Google",
    paragraphs: [
      "Um site profissional e otimizado para SEO, garante um bom posicionamento no Google e pode aumentar o faturamento em até 60%.",
      "Todos os nossos sites são desenvolvidos seguindo as melhores práticas e critérios impostos pelo Google, garantindo o melhor posicionamento possível nas buscas.",
    ],
  },
];

const Presence = () => {
  return (
    <section className="py-12 sm:py-20 md:py-32 bg-background/85 relative z-[2]">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <div className="section-container space-y-16 sm:space-y-24">
        {sections.map((section, idx) => {
          const Icon = section.icon;
          const isReversed = idx % 2 === 1;
          return (
            <ScrollReveal key={idx} variant={isReversed ? "slideRight" : "slideLeft"}>
              <div className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 lg:gap-16 items-center max-w-5xl mx-auto`}>
                {/* Icon/Visual side */}
                <motion.div
                  className="shrink-0 w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-primary/10 border border-primary/30 flex items-center justify-center relative"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    boxShadow: [
                      "0 0 20px hsl(152  76%  50% / 0.1)",
                      "0 0 40px hsl(152  76%  50% / 0.25)",
                      "0 0 20px hsl(152  76%  50% / 0.1)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Icon className="w-16 h-16 sm:w-20 sm:h-20 text-primary icon-breathe" />
                </motion.div>

                {/* Content side */}
                <div className="flex-1 text-center lg:text-left">
                  <span className="text-primary text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3 block">
                    {section.tag}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {section.paragraphs.map((p, pIdx) => (
                      <motion.p
                        key={pIdx}
                        className="text-muted-foreground text-sm sm:text-base leading-relaxed"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + pIdx * 0.15 }}
                      >
                        {p}
                      </motion.p>
                    ))}
                    {section.highlight && (
                      <motion.p
                        className="text-primary font-heading font-bold text-base sm:text-lg mt-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                      >
                        {section.highlight}
                      </motion.p>
                    )}
                  </div>
                  <motion.a
                    href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary font-heading font-semibold text-sm hover:bg-primary/20 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};

export default Presence;
