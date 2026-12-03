import { useState, useEffect, useRef } from "react";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const languages = [
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
];

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

const LanguageSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("pt");
  const menuRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  // Load Google Translate script
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Create hidden container for Google Translate widget
    const container = document.createElement("div");
    container.id = "google_translate_element";
    container.style.display = "none";
    document.body.appendChild(container);

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "pt",
          includedLanguages: "pt,en,es,fr,de,zh-CN",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    // Hide Google Translate banner via CSS
    const style = document.createElement("style");
    style.textContent = `
      .goog-te-banner-frame, .skiptranslate, #goog-gt-tt, .goog-te-balloon-frame {
        display: none !important;
      }
      body { top: 0 !important; }
      .goog-text-highlight { background: none !important; box-shadow: none !important; }
    `;
    document.head.appendChild(style);

    return () => {
      document.body.removeChild(container);
      document.body.removeChild(script);
      document.head.removeChild(style);
    };
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectLanguage = (langCode: string) => {
    setCurrentLang(langCode);
    setIsOpen(false);

    // Trigger Google Translate
    const selectEl = document.querySelector<HTMLSelectElement>(
      ".goog-te-combo"
    );
    if (selectEl) {
      selectEl.value = langCode;
      selectEl.dispatchEvent(new Event("change"));
    }
  };

  const current = languages.find((l) => l.code === currentLang);

  return (
    <div ref={menuRef} className="language-switcher fixed z-[60]">
      {/* Toggle button */}
      <Button variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-full px-3 py-2 shadow-lg hover:border-primary/60 transition-colors"
        aria-label="Selecionar idioma"
        aria-expanded={isOpen}
        aria-controls="language-menu"
      >
        <span className="text-lg">{current?.flag}</span>
        <Globe className="w-4 h-4 text-primary" />
      </Button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div id="language-menu"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 bg-card/95 backdrop-blur-md border border-primary/20 rounded-xl shadow-2xl overflow-hidden min-w-[180px]"
          >
            {languages.map((lang) => (
              <Button variant="ghost"
                key={lang.code}
                onClick={() => selectLanguage(lang.code)}
                className={`w-full justify-start h-auto rounded-none flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-primary/10 ${
                  currentLang === lang.code
                    ? "bg-primary/15 text-primary font-semibold"
                    : "text-foreground"
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="font-heading tracking-wide">{lang.label}</span>
              </Button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
