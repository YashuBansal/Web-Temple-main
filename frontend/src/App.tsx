import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import LoginPage from "./pages/LoginPage";

import MobileAppDevelopment from "./pages/services/MobileAppDevelopment";
import WebDevelopment from "./pages/services/WebDevelopment";
import ECommerceDevelopment from "./pages/services/ECommerceDevelopment";
import BlockChainDevelopment from "./pages/services/BlockChainDevelopment";
import UIUXDesign from "./pages/services/UIUXDesign";
import AIMachineLearning from "./pages/services/AIMachineLearning";

import HireApp from "./pages/resources/HireApp";
import HireFrontend from "./pages/resources/HireFrontend";
import HireBackend from "./pages/resources/HireBackend";
import HireeCommerce from "./pages/resources/HireeCommerce";
import HireDedicated from "./pages/resources/HireDedicated";

import NotFound from "./pages/NotFound";
import ScrollToTop from "@/components/layout/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/loginpage" element={<LoginPage />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Services Routes */}
          <Route path="/services/mobile-app-development" element={<MobileAppDevelopment />} />
          <Route path="/services/web-development" element={<WebDevelopment />} />
          <Route path="/services/eCommerce-development" element={<ECommerceDevelopment />} />
          <Route path="/services/blockchain-development" element={<BlockChainDevelopment />} />
          <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
          <Route path="/services/ai-machine-learning" element={<AIMachineLearning />} />
          
          {/* Resources Routes */}
          <Route path="/resources/app" element={<HireApp />} />
          <Route path="/resources/frontend" element={<HireFrontend />} />
          <Route path="/resources/backend" element={<HireBackend />} />
          <Route path="/resources/ecommerce" element={<HireeCommerce />} />
          <Route path="/resources/dedicated" element={<HireDedicated />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
