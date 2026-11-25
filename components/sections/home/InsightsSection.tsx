"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MotionReveal from "@/components/ui/MotionReveal";
import DataWaves from "@/components/visuals/DataWaves";
import { homeContent } from "@/content/home";

export default function InsightsSection() {
  const { insights } = homeContent;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden">
      {/* Animated Flowing Data Waves Background */}
      <DataWaves linesCount={5} className="opacity-40" />

      {/* Breathing Ambient Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.25, 1],
                opacity: [0.06, 0.16, 0.06],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-10 bottom-20 h-[480px] w-[480px] rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <Container className="relative z-10">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16 sm:mb-20">
          <MotionReveal direction="up" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Strategic Approach
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-[#F5F5F5] leading-[1.15]">
              {insights.headlinePart1}
              <br />
              <span className="text-[#F5B82E]">{insights.headlinePart2}</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#9299A5] leading-relaxed max-w-xl">
              {insights.description}
            </p>
          </MotionReveal>

          <MotionReveal direction="left" delay={0.2} className="lg:col-span-5">
            {/* Abstract Decorative Data Architecture Visual */}
            <div
              aria-hidden="true"
              className="relative rounded-xl border border-white/10 bg-[#0D1118] p-6 overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#F5B82E]/30"
            >
              <div className="absolute top-0 right-0 h-40 w-40 bg-[#F5B82E]/10 rounded-full blur-2xl pointer-events-none animate-pulse" />
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-xs font-mono text-[#F5B82E] uppercase">Framework</span>
                  <span className="text-xs font-mono text-[#9299A5]">v4.2 Data Stack</span>
                </div>
                <div className="space-y-2.5">
                  <div className="h-2 rounded bg-white/10 w-full" />
                  <div className="h-2 rounded bg-[#F5B82E]/30 w-5/6" />
                  <div className="h-2 rounded bg-white/10 w-4/6" />
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="rounded border border-white/5 bg-[#111720] p-2.5 text-center transition-transform hover:scale-105">
                    <span className="text-[10px] uppercase font-mono text-[#9299A5] block">Telemetry</span>
                    <span className="text-xs font-bold text-[#F5F5F5] mt-1 block">Live 360°</span>
                  </div>
                  <div className="rounded border border-white/5 bg-[#111720] p-2.5 text-center transition-transform hover:scale-105">
                    <span className="text-[10px] uppercase font-mono text-[#9299A5] block">Audience</span>
                    <span className="text-xs font-bold text-[#F5B82E] mt-1 block">4M+ Records</span>
                  </div>
                  <div className="rounded border border-white/5 bg-[#111720] p-2.5 text-center transition-transform hover:scale-105">
                    <span className="text-[10px] uppercase font-mono text-[#9299A5] block">Network</span>
                    <span className="text-xs font-bold text-[#F5F5F5] mt-1 block">10k+ Creators</span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* 2x2 Grid of the 4 Original Feature Blocks with Focus Spotlighting */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {insights.featureBlocks.map((block, index) => (
            <MotionReveal
              key={block.title}
              direction="up"
              delay={index * 0.1}
              className={`transition-all duration-300 ${
                hoveredIdx !== null && hoveredIdx !== index
                  ? "opacity-50 scale-[0.985]"
                  : "opacity-100 scale-100"
              }`}
            >
              <div onMouseEnter={() => setHoveredIdx(index)}>
                <SpotlightCard
                  enableBorderBeam={hoveredIdx === index}
                  className="p-6 sm:p-8 h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5B82E]/10 text-xs font-bold text-[#F5B82E] border border-[#F5B82E]/20">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-[#F5F5F5] group-hover:text-[#F5B82E] transition-colors">
                      {block.title}
                    </h3>
                  </div>
                  <div className="space-y-3 text-sm text-[#9299A5] leading-relaxed">
                    {block.paragraphs.map((p, pIndex) => (
                      <p key={pIndex}>{p}</p>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
