import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Story from "@/components/Story";
import Mechanism from "@/components/Mechanism";
import Services from "@/components/Services";
import WhatYouGet from "@/components/WhatYouGet";
import Transformation from "@/components/Transformation";
import Testimonials from "@/components/Testimonials";
import Objections from "@/components/Objections";
import Guarantee from "@/components/Guarantee";
import Features from "@/components/Features";
import Presence from "@/components/Presence";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import MiniCTA from "@/components/MiniCTA";
import ScrollScene from "@/components/motion/ScrollScene";
import SectionDots from "@/components/motion/SectionDots";
import VelocityMarquee from "@/components/motion/VelocityMarquee";

const Index = () => {
  return (
    <main className="master-home min-h-screen bg-background pb-16 relative" role="main">
      <a href="#hero" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground">
        Pular para o conteúdo principal
      </a>

      <ScrollScene label="Início" variant="hero"><Hero /></ScrollScene>
      <VelocityMarquee />
      <ScrollScene label="Desafios"><PainPoints /></ScrollScene>
      <ScrollScene label="História"><Story /></ScrollScene>
      <ScrollScene label="Método"><Mechanism /></ScrollScene>
      <ScrollScene label="Serviços"><Services /></ScrollScene>
      <ScrollScene label="Entregas"><WhatYouGet /></ScrollScene>
      <ScrollScene label="Transformação"><Transformation /></ScrollScene>
      <ScrollScene label="Depoimentos"><Testimonials /></ScrollScene>
      <MiniCTA headline="Gostou dos resultados?" subtext="Converse com a gente e descubra o que podemos fazer pelo seu negócio" />
      <ScrollScene label="Dúvidas comuns"><Objections /></ScrollScene>
      <ScrollScene label="Garantia"><Guarantee /></ScrollScene>
      <ScrollScene label="Diferenciais"><Features /></ScrollScene>
      <MiniCTA headline="Quer ver seu projeto sair do papel?" subtext="Orçamento gratuito — resposta em até 2 horas" />
      <ScrollScene label="Presença"><Presence /></ScrollScene>
      <ScrollScene label="Números"><Stats /></ScrollScene>
      <ScrollScene label="Equipe"><Team /></ScrollScene>
      <ScrollScene label="FAQ"><FAQ /></ScrollScene>
      <VelocityMarquee speed={-3} />
      <ScrollScene label="Contato"><FinalCTA /></ScrollScene>
      <Footer />
      <SectionDots />
      <WhatsAppButton />
      <BottomNav />
    </main>
  );
};

export default Index;
