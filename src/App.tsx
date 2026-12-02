import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import ServicePage from "./pages/ServicePage";
import NotFound from "./pages/NotFound";
import HashScrollHandler from "./components/HashScrollHandler";
import GlobalMotion from "./components/motion/GlobalMotion";
import SiteHeader from "./components/SiteHeader";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { MotionConfig } from "framer-motion";
import GoinaFest from "./pages/GoinaFest";
import ProgressMetricCardDemo from "./components/progress-metric-card-demo";

const queryClient = new QueryClient();

const SiteLayout = () => (
  <>
    <GlobalMotion />
    <SiteHeader />
    <LanguageSwitcher />
    <Outlet />
  </>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <HashScrollHandler />
        <Routes>
          <Route path="/goina-fest" element={<GoinaFest />} />
          <Route path="/progress-metric-card" element={<ProgressMetricCardDemo />} />
          <Route element={<SiteLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/servicos" element={<Navigate to="/#servicos" replace />} />
          <Route path="/servicos/:slug" element={<ServicePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </MotionConfig>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
