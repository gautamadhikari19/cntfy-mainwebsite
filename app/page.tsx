import type { Metadata } from "next";
import HeroSection from "@/components/sections/home/HeroSection";
import ClientLogosSection from "@/components/sections/home/ClientLogosSection";
import AboutSection from "@/components/sections/home/AboutSection";
import ServicesOverviewSection from "@/components/sections/home/ServicesOverviewSection";
import InsightsSection from "@/components/sections/home/InsightsSection";
import StatsSection from "@/components/sections/home/StatsSection";
import FinalCtaSection from "@/components/sections/home/FinalCtaSection";
import { homeContent } from "@/content/home";

export const metadata: Metadata = {
  title: homeContent.seo.title,
  description: homeContent.seo.description,
  alternates: {
    canonical: homeContent.seo.canonical,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientLogosSection />
      <AboutSection />
      <ServicesOverviewSection />
      <InsightsSection />
      <StatsSection />
      <FinalCtaSection />
    </>
  );
}
