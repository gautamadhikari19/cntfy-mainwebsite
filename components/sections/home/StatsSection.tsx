"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import StatCounter from "@/components/ui/StatCounter";
import GlowLines from "@/components/visuals/GlowLines";
import DataWaves from "@/components/visuals/DataWaves";
import MotionReveal from "@/components/ui/MotionReveal";
import { homeContent } from "@/content/home";

export default function StatsSection() {
  const { stats } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0D1118] py-20 sm:py-24 border-y border-white/10">
      {/* Animated Vertical Glowing Beams */}
      <GlowLines />

      {/* Layered Animated Flowing Sine Waves */}
      <DataWaves linesCount={4} className="opacity-30" />

      {/* Ambient Breathing Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.08, 0.2, 0.08],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[700px] rounded-full bg-[#F5B82E]/10 blur-[130px]"
      />

      <Container className="relative z-10">
        <MotionReveal direction="up" className="text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
            Proven Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F5F5]">
            {stats.heading}
          </h2>
        </MotionReveal>

        {/* Horizontal arrangement of the 5 stats with staggered reveal */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 justify-items-center">
          {stats.items.map((stat, idx) => (
            <MotionReveal key={stat.label} direction="up" delay={idx * 0.08}>
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
