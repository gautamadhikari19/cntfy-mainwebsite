"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import { homeContent } from "@/content/home";

export default function HeroSection() {
  const { hero } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center overflow-hidden bg-[#080B10] py-20 sm:py-28">
      {/* Interactive Cursor-Reactive Particle Network */}
      <ParticleNetwork interactive={true} className="opacity-75" />

      {/* Breathing Ambient Radial Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.15, 1],
                opacity: [0.12, 0.2, 0.12],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-32 top-1/4 h-[480px] w-[480px] rounded-full bg-[#F5B82E]/10 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.05, 0.12, 0.05],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute -left-32 bottom-10 h-[380px] w-[380px] rounded-full bg-[#F5B82E]/5 blur-[120px]"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* Eyebrow badge with subtle entry */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111720]/80 px-4 py-1.5 backdrop-blur-sm shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#F5B82E] animate-pulse" />
            <span className="text-xs sm:text-sm font-medium tracking-wide text-[#9299A5]">
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Headline (LCP text element) */}
          <motion.h1
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeCurve }}
            className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.08]"
          >
            {hero.headlinePart1}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5F5F5] via-[#F5F5F5] to-[#F5B82E]">
              {hero.headlinePart2}
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeCurve }}
            className="mt-6 sm:mt-8 text-lg sm:text-xl text-[#9299A5] leading-relaxed max-w-2xl"
          >
            {hero.supportingText}
          </motion.p>

          {/* CTAs with hover lift */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: easeCurve }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
          >
            <div className="transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]">
              <Button href={hero.primaryCta.href} variant="primary" size="lg">
                {hero.primaryCta.label}
              </Button>
            </div>
            <div className="transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]">
              <Button href={hero.secondaryCta.href} variant="outline" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
