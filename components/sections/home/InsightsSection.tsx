"use client";

import React from "react";
import Container from "@/components/ui/Container";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MotionReveal from "@/components/ui/MotionReveal";
import DataWaves from "@/components/visuals/DataWaves";
import { homeContent } from "@/content/home";

export default function InsightsSection() {
  const { insights } = homeContent;

  return (
    <section
      aria-labelledby="insights-heading"
      className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden"
    >
      <DataWaves linesCount={4} className="opacity-35" />

      <Container className="relative z-10">
        {/* Clean Editorial Split Header */}
        <MotionReveal
          direction="up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-16 border-b border-white/10 pb-10"
        >
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Strategic Approach
            </span>
            <h2
              id="insights-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-[#F5F5F5] leading-[1.15]"
            >
              {insights.headlinePart1}
              <br />
              <span className="text-[#F5B82E]">{insights.headlinePart2}</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#9299A5] leading-relaxed">
              {insights.description}
            </p>
          </div>
        </MotionReveal>

        {/* 2x2 Grid of Feature Blocks (no sibling dimming or spinning border beams) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {insights.featureBlocks.map((block, index) => (
            <MotionReveal
              key={block.title}
              direction="up"
              delay={index * 0.08}
              className="h-full"
            >
              <SpotlightCard className="p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F5B82E]/10 font-mono text-xs font-semibold text-[#F5B82E] border border-[#F5B82E]/25">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-[#F5F5F5] transition-colors duration-200 group-hover:text-[#F5B82E]">
                    {block.title}
                  </h3>
                </div>
                <div className="space-y-3 text-sm text-[#9299A5] leading-relaxed">
                  {block.paragraphs.map((p, pIndex) => (
                    <p key={pIndex}>{p}</p>
                  ))}
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
