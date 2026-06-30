import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

interface MiniCTAProps {
  headline?: string;
  subtext?: string;
}

const MiniCTA = ({ 
  headline = "Pronto para começar?", 
  subtext = "Fale com um especialista agora — sem compromisso" 
}: MiniCTAProps) => {
  return (
    <motion.section
      className="py-8 sm:py-12 bg-primary/5 border-y border-primary/10 relative z-[2]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8 max-w-4xl mx-auto">
          <div className="text-center sm:text-left">
            <h3 className="font-heading text-lg sm:text-2xl font-bold text-foreground">{headline}</h3>
            <p className="text-sm text-muted-foreground mt-1">{subtext}</p>
          </div>
          <MagneticButton>
            <a
              href="https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas."
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                className="btn-rewind flex items-center gap-2 px-6 py-3 rounded-xl bg-[hsl(var(--btn-green-dark))] hover:bg-[hsl(var(--btn-green-darker))] text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-black/40 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle className="w-4 h-4" />
                <span className="btn-rewind-text" data-text="Quero começar agora">Quero começar agora</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </a>
          </MagneticButton>
        </div>
      </div>
    </motion.section>
  );
};

export default MiniCTA;
