import { Home, Briefcase, MessageCircle, Grid2X2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function BottomNav() {
  const location = useLocation();
  const items = [{ label: "Início", icon: Home, to: "/#hero" }, { label: "Serviços", icon: Briefcase, to: "/#servicos" }, { label: "Portfólio", icon: Grid2X2, to: "/portfolio" }];
  return <nav aria-label="Navegação inferior" className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-border bg-background pb-[env(safe-area-inset-bottom)]">
    <div className="grid grid-cols-4 max-w-lg mx-auto gap-1 p-2">
      {items.map(item => <Button key={item.to} variant="ghost" asChild className={`h-14 rounded-lg ${location.pathname + location.hash === item.to ? "text-primary bg-primary/5" : "text-muted-foreground"}`}><Link to={item.to} className="flex-col gap-1"><item.icon /><span className="text-[11px]">{item.label}</span></Link></Button>)}
      <Button variant="ghost" asChild className="h-14 rounded-lg text-muted-foreground"><a href="https://wa.me/5561993086986" target="_blank" rel="noopener noreferrer" className="flex-col gap-1"><MessageCircle /><span className="text-[11px]">Contato</span></a></Button>
    </div>
  </nav>;
}
