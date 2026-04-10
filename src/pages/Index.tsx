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
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import StarfieldBackground from "@/components/StarfieldBackground";

const Index = () => {
  return (
    <main className="min-h-screen bg-background pb-16 relative" role="main">
      {/* Skip navigation link for accessibility */}
      <a href="#hero" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md">
        Pular para o conteúdo principal
      </a>
      <StarfieldBackground />

      {/* Ambient glow orbs — same as Portfolio */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[50%] left-[60%] w-[350px] h-[350px] bg-primary/3 rounded-full blur-[160px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <LanguageSwitcher />
      <Hero />
      <PainPoints />
      <Story />
      <Mechanism />
      <Services />
      <WhatYouGet />
      <Transformation />
      <Testimonials />
      <Objections />
      <Guarantee />
      <Features />
      <Presence />
      <Stats />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
      <BottomNav />
    </main>
  );
};

export default Index;
