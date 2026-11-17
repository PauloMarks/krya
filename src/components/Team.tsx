import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import pauloPhoto from "@/assets/team/paulo-marks.png";
import felipePhoto from "@/assets/team/felipe-marques.png";
import fidaPhoto from "@/assets/team/fida-mary.png";
import erickPhoto from "@/assets/team/erick-fonseca.png";

const team = [
  {
    name: "Paulo Marks",
    role: "Desenvolvedor",
    description:
      "Arquiteta sistemas web rápidos, escaláveis e prontos para crescer. Especialista em React, TypeScript, Next.js e Tailwind CSS, com PWA habilitado via vite-plugin-pwa e dados persistidos no Supabase.",
    stack: ["TypeScript", "React", "Next.js", "Tailwind", "Supabase", "PWA"],
    featured: true,
    photo: pauloPhoto,
  },
  {
    name: "Felipe Marques",
    role: "Head de Design",
    description:
      "Transforma ideias em interfaces memoráveis. Lidera a identidade visual com foco em UX, branding e experiências que convertem.",
    photo: felipePhoto,
  },
  {
    name: "Fida Mary",
    role: "Especialista em SEO",
    description:
      "Coloca seu negócio no topo do Google. Domina SEO técnico, conteúdo estratégico e otimizações que geram tráfego orgânico qualificado.",
    photo: fidaPhoto,
  },
  {
    name: "Erick Fonseca",
    role: "Especialista em Tráfego Pago",
    description:
      "Cria campanhas de alta performance no Google e Meta Ads. Foca em ROI, segmentação precisa e escala previsível de leads.",
    photo: erickPhoto,
  },
];

const Team = () => <section id="equipe" className="relative py-12 md:py-24" aria-labelledby="equipe-title">
  <div className="section-container relative z-10">
    <ScrollReveal className="mb-10 md:mb-16"><div className="flex justify-between items-center border-b border-border pb-5 mb-8"><span className="type-label text-gold">As pessoas por trás</span><span className="type-mono text-muted-foreground">KRYA / Equipe</span></div><h2 id="equipe-title" className="type-display-xl max-w-3xl">Talento humano.<br /><em className="font-editorial text-gold">Inteligência digital.</em></h2><p className="type-body-lg text-muted-foreground max-w-xl mt-6">Especialistas que unem tecnologia, design e estratégia para entregar resultados reais para o seu negócio.</p></ScrollReveal>
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={.04}>
      {team.map(member => <StaggerItem key={member.name} className={member.featured ? "team-member team-featured" : "team-member"}>
        <img src={member.photo} alt={`${member.name} — ${member.role}`} width={1024} height={1024} loading="lazy" className="team-photo" />
        <div><h3>{member.name}</h3><span className="type-label text-gold block mb-4">{member.role}</span><p className="text-muted-foreground leading-relaxed">{member.description}</p>{member.stack && <div className="flex flex-wrap gap-2 mt-5">{member.stack.map(tech => <span key={tech} className="type-caption border-b border-border py-1 text-foreground">{tech}</span>)}</div>}</div>
      </StaggerItem>)}
    </StaggerContainer>
  </div>
</section>;

export default Team;
