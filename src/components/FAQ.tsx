import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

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
    <section className="py-24 sm:py-32 relative">
      {/* Grid background */}
      <div className="absolute inset-0 radiant-grid opacity-20" />
      
      <div className="section-container relative z-10">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Perguntas
            <span className="text-primary"> Frequentes</span>
          </h2>
        </ScrollReveal>

        {/* FAQ Accordion */}
        <ScrollReveal delay={0.2}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass border-border/50 rounded-2xl px-6 data-[state=open]:border-primary/30 transition-colors"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold hover:text-primary hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQ;