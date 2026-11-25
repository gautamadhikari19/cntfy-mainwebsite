"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import GlobeIndiaArcs from "@/components/visuals/GlobeIndiaArcs";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import { homeContent } from "@/content/home";

export default function FinalCtaSection() {
  const { finalCta } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden">
      {/* Interactive Cursor-Reactive Particle Network in Section Background */}
      <ParticleNetwork
        nodeCountDesktop={45}
        nodeCountMobile={18}
        interactive={true}
        className="opacity-40"
      />

      {/* Breathing Ambient Radial Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.25, 1],
                opacity: [0.08, 0.18, 0.08],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1118]/90 p-8 sm:p-12 lg:p-16 shadow-2xl transition-all duration-300 hover:border-[#F5B82E]/40 backdrop-blur-sm">
          {/* Breathing gold ambient glow inside card */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scale: [1, 1.25, 1],
                    opacity: [0.12, 0.25, 0.12],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#F5B82E]/10 blur-[100px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Text on the Left */}
            <MotionReveal direction="up" className="lg:col-span-7 z-10 flex flex-col items-start">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3">
                Start Your Journey
              </span>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]">
                {finalCta.headlinePart1}
                <br />
                <span className="text-[#F5B82E]">{finalCta.headlinePart2}</span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#9299A5] leading-relaxed max-w-xl">
                {finalCta.supportingText}
              </p>

              <div className="mt-8 transition-transform duration-200 hover:scale-[1.03]">
                <Button href={finalCta.cta.href} variant="primary" size="lg">
                  {finalCta.cta.label}
                </Button>
              </div>
            </MotionReveal>

            {/* Global Telemetry Globe with Arcs Directing Across and Out of India */}
            <MotionReveal
              direction="left"
              delay={0.2}
              className="lg:col-span-5 flex justify-center items-center relative min-h-[320px] sm:min-h-[380px]"
            >
              <GlobeIndiaArcs className="h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]" />
            </MotionReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
