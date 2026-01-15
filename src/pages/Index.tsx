import RadiantBackground from "@/components/RadiantBackground";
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
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen bg-background relative">
      {/* Global radiant background */}
      <RadiantBackground />
      
      {/* Content */}
      <div className="relative z-10">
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
        <FAQ />
        <FinalCTA />
        <Footer />
      </div>
      
      <WhatsAppButton />
    </main>
  );
};

export default Index;