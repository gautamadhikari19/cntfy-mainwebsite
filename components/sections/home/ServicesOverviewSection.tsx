"use client";

import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/ui/ServiceCard";
import MotionReveal from "@/components/ui/MotionReveal";
import CyberGrid from "@/components/visuals/CyberGrid";
import { homeContent } from "@/content/home";

export default function ServicesOverviewSection() {
  const { servicesOverview } = homeContent;

  return (
    <section
      aria-labelledby="services-overview-heading"
      className="bg-[#0D1118] py-20 sm:py-28 relative overflow-hidden border-t border-white/5"
    >
      <CyberGrid gridSize={54} pulseCount={4} className="opacity-45" />

      <Container className="relative z-10">
        {/* Section Header */}
        <MotionReveal
          direction="up"
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Our Capabilities
            </span>
            <h2
              id="services-overview-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-[#F5F5F5] leading-[1.15]"
            >
              {servicesOverview.headingPart1}
              <br />
              <span className="text-[#F5B82E]">{servicesOverview.headingPart2}</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#9299A5] leading-relaxed">
              {servicesOverview.supportingText}
            </p>
          </div>

          <div className="shrink-0">
            <Button href={servicesOverview.cta.href} variant="outline" size="md">
              {servicesOverview.cta.label}
            </Button>
          </div>
        </MotionReveal>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {servicesOverview.cards.map((card, idx) => (
            <MotionReveal key={card.id} direction="up" delay={idx * 0.08} className="h-full">
              <ServiceCard
                id={card.id}
                title={card.title}
                description={card.description}
                icon={card.icon}
              />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
