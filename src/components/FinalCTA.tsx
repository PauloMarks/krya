import { MessageCircle, ArrowUpRight, User } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  return <section id="contato" className="contact-editorial relative z-[2] py-12 sm:py-24 border-y border-border">
    <div className="section-container"><ScrollReveal><div className="flex justify-between items-center border-b border-border pb-5 mb-10"><span className="type-label text-gold">Comece uma conversa</span><span className="type-mono text-muted-foreground">KRYA / Contato</span></div><div className="grid md:grid-cols-2 gap-10 items-center"><h2 className="type-display-xl">A próxima grande<br /><em className="font-editorial text-gold">ideia é a sua.</em></h2><div><p className="type-body-lg text-muted-foreground mb-8">Nossa equipe de especialistas vai te ajudar a encontrar a melhor solução para você.</p><Button asChild size="xl" className="max-w-full h-auto"><a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer"><MessageCircle />Sim, quero meu projeto agora<ArrowUpRight /></a></Button><p className="type-caption mt-5">Resposta em até 2 horas · Orçamento gratuito</p><Button asChild variant="ghost" className="mt-6"><a href="https://portfolio-paulomarks.lovable.app/" target="_blank" rel="noopener noreferrer"><User />Meu Currículo<ArrowUpRight /></a></Button></div></div></ScrollReveal></div>
  </section>;
}
