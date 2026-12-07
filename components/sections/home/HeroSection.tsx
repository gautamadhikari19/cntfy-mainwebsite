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
    <section
      aria-label="Hero"
      className="relative min-h-[82vh] sm:min-h-[86vh] flex items-center overflow-hidden bg-[#080B10] py-20 sm:py-28"
    >
      {/* Interactive Cursor-Reactive Particle Network */}
      <ParticleNetwork interactive={true} className="opacity-70" />

      {/* Restrained static ambient radial light (zero GPU overdraw animation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_75%_35%,rgba(245,184,46,0.08),transparent_70%)]"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* Editorial Eyebrow (no decorative pulsing dot) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeCurve }}
            className="mb-6 flex items-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-8 bg-[#F5B82E]" />
            <span className="text-xs sm:text-sm font-medium tracking-wide text-[#F5B82E]">
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Headline (LCP element) */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: easeCurve }}
            className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.08]"
          >
            {hero.headlinePart1}
            <br />
            <span className="text-[#F5B82E]">{hero.headlinePart2}</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: easeCurve }}
            className="mt-6 sm:mt-8 text-lg sm:text-xl text-[#9299A5] leading-relaxed max-w-2xl"
          >
            {hero.supportingText}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: easeCurve }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href={hero.primaryCta.href} variant="primary" size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
