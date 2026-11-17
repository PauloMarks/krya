import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
interface MiniCTAProps { headline?: string; subtext?: string }
export default function MiniCTA({ headline = "Pronto para começar?", subtext = "Fale com um especialista agora — sem compromisso" }: MiniCTAProps) {
 return <section className="py-8 sm:py-12 border-y border-border relative z-[2]"><div className="section-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"><div><h3 className="type-h3 text-foreground">{headline}</h3><p className="type-body text-muted-foreground mt-2">{subtext}</p></div><Button asChild variant="chrome" size="lg"><a href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." target="_blank" rel="noopener noreferrer"><MessageCircle />Quero começar agora<ArrowUpRight /></a></Button></div></section>;
}
