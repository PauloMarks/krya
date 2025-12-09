import kryaLogo from "@/assets/krya-logo.png";

const Footer = () => {
  return (
    <footer className="py-12 bg-card border-t border-primary/20 relative overflow-hidden">
      {/* Futuristic accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <img 
            src={kryaLogo} 
            alt="KRYA" 
            className="h-16 w-auto transition-transform duration-300 hover:scale-110 cursor-pointer"
          />

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} KRYA Agência de Desenvolvimento de Sistemas. Todos os direitos reservados.
          </p>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a 
              href="https://contate.me/arkdiitall" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Contato
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
