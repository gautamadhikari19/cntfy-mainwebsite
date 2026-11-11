import React from "react";
import Container from "@/components/ui/Container";
import LogoMarquee from "@/components/ui/LogoMarquee";
import { homeContent } from "@/content/home";

export default function ClientLogosSection() {
  const { clientLogos } = homeContent;

  return (
    <section className="border-y border-white/10 bg-[#0D1118] py-14 sm:py-16">
      <Container>
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#9299A5] font-semibold">
            {clientLogos.heading}
          </p>
        </div>
      </Container>
      <LogoMarquee logos={clientLogos.logos} />
    </section>
  );
}
