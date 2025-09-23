import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { useEffect } from "react";
import { PhoneButton } from "@/components/ui/phone-button";

const Index = () => {
  useEffect(() => {
      document.title = "Web Temple";
    }, []);
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <WhatsAppButton />
      <PhoneButton />
    </Layout>
  );
};

export default Index;
