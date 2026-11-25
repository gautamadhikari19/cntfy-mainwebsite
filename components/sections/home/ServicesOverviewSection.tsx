"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/ui/ServiceCard";
import MotionReveal from "@/components/ui/MotionReveal";
import CyberGrid from "@/components/visuals/CyberGrid";
import { homeContent } from "@/content/home";

export default function ServicesOverviewSection() {
  const { servicesOverview } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#0D1118] py-20 sm:py-28 relative overflow-hidden border-t border-white/5">
      {/* Animated Cyber Grid with moving light pulses */}
      <CyberGrid gridSize={52} pulseCount={6} className="opacity-60" />

      {/* Ambient Breathing Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.06, 0.15, 0.06],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-1/4 top-10 h-[450px] w-[450px] rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <MotionReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Our Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-[#F5F5F5] leading-[1.15]">
              {servicesOverview.headingPart1}
              <br />
              <span className="text-[#F5B82E]">{servicesOverview.headingPart2}</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#9299A5] leading-relaxed">
              {servicesOverview.supportingText}
            </p>
          </div>

          <div className="shrink-0 transition-transform duration-200 hover:scale-[1.03]">
            <Button href={servicesOverview.cta.href} variant="outline" size="md">
              {servicesOverview.cta.label}
            </Button>
          </div>
        </MotionReveal>

        {/* 4 Evenly Spaced Cards with staggered scroll reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesOverview.cards.map((card, idx) => (
            <MotionReveal key={card.id} direction="up" delay={idx * 0.1}>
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
