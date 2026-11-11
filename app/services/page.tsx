import type { Metadata } from "next";
import ServicesHeroSection from "@/components/sections/services/ServicesHeroSection";
import ServicesGridSection from "@/components/sections/services/ServicesGridSection";
import { servicesContent } from "@/content/services";

export const metadata: Metadata = {
  title: servicesContent.seo.title,
  description: servicesContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      <ServicesGridSection />
    </>
  );
}
