"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import { whyUsContent } from "@/content/whyUs";

export default function MissionSection() {
  const { hero } = whyUsContent;
  const shouldReduceMotion = useReducedMotion();

  // Stagger animation variants for hero content
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#080B10] py-24 sm:py-32 border-b border-white/5">
      {/* Subtle mouse-reactive ambient particle constellation canvas */}
      <ParticleNetwork
        nodeCountDesktop={55}
        nodeCountMobile={22}
        className="opacity-45"
        interactive={true}
      />

      {/* Subtle ambient radial glow behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full bg-[#F5B82E]/5 blur-[140px]"
      />

      {/* Coordinate grid accent lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"
      />

      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111720]/80 px-4 py-1.5 backdrop-blur-sm transition-all duration-300 hover:border-[#F5B82E]/40 hover:bg-[#111720]">
              <span className="h-2 w-2 rounded-full bg-[#F5B82E] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#F5B82E] uppercase">
                Why Us
              </span>
            </div>
          </motion.div>

          {/* Main Heading with clip/rise reveal */}
          <motion.div variants={itemVariants} className="overflow-hidden">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]">
              {hero.heading}
            </h1>
          </motion.div>

          {/* Staggered Mission Paragraphs */}
          <div className="mt-8 space-y-5 text-lg sm:text-xl text-[#9299A5] leading-relaxed">
            {hero.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                variants={itemVariants}
                className={
                  i === 0
                    ? "text-[#F5F5F5] font-medium leading-relaxed"
                    : "leading-relaxed"
                }
              >
                {para}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
