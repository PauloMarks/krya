import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
 return <main className="not-found-editorial min-h-[70vh] bg-background flex items-center"><div className="section-container w-full py-12"><span className="type-label text-mineral">KRYA / 404</span><h1 className="type-display-xl mt-6 mb-6">Página não encontrada.</h1><p className="type-body-lg text-muted-foreground mb-8">Este endereço não está disponível.</p><Button asChild size="lg"><Link to="/">Voltar ao início<ArrowUpRight /></Link></Button></div></main>;
}
