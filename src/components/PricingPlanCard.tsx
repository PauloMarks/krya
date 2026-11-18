import { ArrowUpRight, Check, Crown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PricingPlan } from "@/data/servicesData";

interface PricingPlanCardProps {
  plan: PricingPlan;
  index: number;
  href: string;
}

/** A shared investment ledger keeps both service views visually consistent. */
export default function PricingPlanCard({ plan, index, href }: PricingPlanCardProps) {
  return <article className="plan-ledger" data-recommended={Boolean(plan.popular)}>
    <header className="plan-ledger-heading">
      <span className="type-mono text-muted-foreground">{String(index + 1).padStart(2, "0")} / PLANO</span>
      {plan.popular && <span className="plan-recommendation"><Crown className="h-3.5 w-3.5" />Recomendado</span>}
    </header>
    <div className="plan-ledger-investment">
      <h3>{plan.name}</h3>
      <p className="plan-price">{plan.price}</p>
      <span className="type-caption">pagamento único</span>
    </div>
    <ul className="plan-features">
      {plan.features.map(feature => <li key={feature}><Check className="h-4 w-4 text-mineral shrink-0" /><span>{feature}</span></li>)}
    </ul>
    <Button asChild variant={plan.popular ? "mineral" : "outline"} size="lg" className="w-full h-auto min-h-12">
      <a href={href} target="_blank" rel="noopener noreferrer"><MessageCircle />Contratar Agora<ArrowUpRight /></a>
    </Button>
  </article>;
}