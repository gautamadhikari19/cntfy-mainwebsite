"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import LogoMarquee from "@/components/ui/LogoMarquee";
import CyberGrid from "@/components/visuals/CyberGrid";
import { homeContent } from "@/content/home";

export default function ClientLogosSection() {
  const { clientLogos } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0D1118] py-14 sm:py-16">
      {/* Animated Cyber Grid Background */}
      <CyberGrid gridSize={54} pulseCount={5} className="opacity-70" />

      {/* Subtle Ambient Radial Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.08, 0.16, 0.08],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[600px] rounded-full bg-[#F5B82E]/10 blur-[130px]"
      />

      <Container className="relative z-10">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#9299A5] font-semibold">
            {clientLogos.heading}
          </p>
        </div>
      </Container>
      <div className="relative z-10">
        <LogoMarquee logos={clientLogos.logos} />
      </div>
    </section>
  );
}
