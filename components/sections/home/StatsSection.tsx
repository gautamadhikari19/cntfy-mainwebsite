"use client";

import React from "react";
import Container from "@/components/ui/Container";
import StatCounter from "@/components/ui/StatCounter";
import GlowLines from "@/components/visuals/GlowLines";
import MotionReveal from "@/components/ui/MotionReveal";
import { homeContent } from "@/content/home";

export default function StatsSection() {
  const { stats } = homeContent;

  return (
    <section className="relative overflow-hidden bg-[#0D1118] py-20 sm:py-24 border-y border-white/10">
      <GlowLines />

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
