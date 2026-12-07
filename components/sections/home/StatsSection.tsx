"use client";

import React from "react";
import Container from "@/components/ui/Container";
import StatCounter from "@/components/ui/StatCounter";
import GlowLines from "@/components/visuals/GlowLines";
import DataWaves from "@/components/visuals/DataWaves";
import MotionReveal from "@/components/ui/MotionReveal";
import { homeContent } from "@/content/home";

export default function StatsSection() {
  const { stats } = homeContent;

  return (
    <section
      aria-labelledby="stats-heading"
      className="relative overflow-hidden bg-[#0D1118] py-20 sm:py-24 border-y border-white/10"
    >
      <GlowLines />
      <DataWaves linesCount={3} className="opacity-25" />

      <Container className="relative z-10">
        <MotionReveal direction="up" className="text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
            Proven Track Record
          </span>
          <h2
            id="stats-heading"
            className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F5F5]"
          >
            {stats.heading}
          </h2>
        </MotionReveal>

        {/* Responsive 2 -> 3 (tablet) -> 5 (desktop) arrangement */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 justify-items-center sm:justify-items-start">
          {stats.items.map((stat, idx) => (
            <MotionReveal key={stat.label} direction="up" delay={idx * 0.06}>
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
