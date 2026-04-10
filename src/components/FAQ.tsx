import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

const FAQ = () => {
  const faqs = [
    {
      question: "Vocês criam sistemas do zero?",
      answer: "Sim, SaaS, apps, marketplace, chatbots, dashboards e qualquer sistema personalizado.",
    },
    {
      question: "Vocês fazem copy e design também?",
      answer: "Sim. Páginas de venda, captura, site institucional, vídeos, locução e identidade visual.",
    },
    {
      question: "Preciso fornecer algo complexo?",
      answer: "Não. Basta explicar sua ideia. Nós traduzimos em algo profissional.",
    },
    {
      question: "Vocês dão suporte?",
      answer: "Sim, suporte direto durante o desenvolvimento.",
    },
    {
      question: "Vocês fazem vídeo de propaganda?",
      answer: "Sim. Vídeos curtos, comerciais, anúncios e locuções profissionais.",
    },
  ];

  return (
    <section className="py-12 sm:py-20 md:py-32 bg-gradient-hero relative z-[2] scan-line-overlay">
      <div className="absolute top-0 left-0 right-0 neon-line-animated" />

      <div className="section-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6">
            <AnimatedText text="Perguntas" animation="scan" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" Frequentes" animation="neon" triggerOnScroll delay={0.2} />
            </span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-card/50 border border-border rounded-2xl px-6 data-[state=open]:border-primary/30 data-[state=open]:glow-border transition-all duration-300 hover:border-primary/20"
                  >
                    <AccordionTrigger className="text-left font-heading font-semibold hover:text-primary hover:no-underline py-6">
                      <span className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0 border border-primary/20">
                          {index + 1}
                        </span>
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6 pl-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQ;
