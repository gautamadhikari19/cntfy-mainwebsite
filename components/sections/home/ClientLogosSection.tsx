"use client";

import React from "react";
import Container from "@/components/ui/Container";
import LogoMarquee from "@/components/ui/LogoMarquee";
import CyberGrid from "@/components/visuals/CyberGrid";
import { homeContent } from "@/content/home";

export default function ClientLogosSection() {
  const { clientLogos } = homeContent;

  return (
    <section
      aria-label={clientLogos.heading}
      className="relative overflow-hidden border-y border-white/10 bg-[#0D1118] py-14 sm:py-16"
    >
      {/* Subtle Coordinate Grid Background */}
      <CyberGrid gridSize={56} pulseCount={4} className="opacity-55" />

      <Container className="relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-xs uppercase tracking-[0.25em] text-[#9299A5] font-semibold">
            {clientLogos.heading}
          </h2>
        </div>
      </Container>
      <div className="relative z-10">
        <LogoMarquee logos={clientLogos.logos} />
      </div>
    </section>
  );
}
