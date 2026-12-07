"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import { whyUsContent } from "@/content/whyUs";

export default function MissionSection() {
  const { hero } = whyUsContent;
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="mission-heading"
      className="relative overflow-hidden bg-[#080B10] py-24 sm:py-32 border-b border-white/5"
    >
      <ParticleNetwork
        nodeCountDesktop={48}
        nodeCountMobile={18}
        className="opacity-45"
        interactive={true}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_30%_50%,rgba(245,184,46,0.06),transparent_70%)]"
      />

      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate="visible"
          className="max-w-3xl"
        >
          {/* Crisp editorial eyebrow */}
          <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#F5B82E]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#F5B82E] uppercase">
              Why Us
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            id="mission-heading"
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]"
          >
            {hero.heading}
          </motion.h1>

          {/* Mission Paragraphs */}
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
