import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import ServicePage from "./pages/ServicePage";
import NotFound from "./pages/NotFound";
import HashScrollHandler from "./components/HashScrollHandler";
import GlobalMotion from "./components/motion/GlobalMotion";
import SiteHeader from "./components/SiteHeader";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { MotionConfig } from "framer-motion";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <HashScrollHandler />
        <GlobalMotion />
        <SiteHeader />
        <LanguageSwitcher />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/servicos" element={<Navigate to="/#servicos" replace />} />
          <Route path="/servicos/:slug" element={<ServicePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </MotionConfig>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
