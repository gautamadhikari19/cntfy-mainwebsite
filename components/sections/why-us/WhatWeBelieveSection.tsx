"use client";

import React, { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import TopographicRadar from "@/components/visuals/TopographicRadar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { whyUsContent } from "@/content/whyUs";

export default function WhatWeBelieveSection() {
  const { whatWeBelieve } = whyUsContent;
  const [hoveredPara, setHoveredPara] = useState<number | null>(null);

  return (
    <section className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden">
      {/* Animated concentric pulse / topographic radar wave canvas */}
      <TopographicRadar
        ringCount={9}
        interactive={true}
        className="opacity-40"
      />

      {/* Ambient background glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 h-[500px] w-[650px] rounded-full bg-[#F5B82E]/5 blur-[150px]"
      />

      <Container className="relative z-10">
        {/* Section Heading & Hero Visual Banner */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <MotionReveal direction="up">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Core Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5] mb-8">
              {whatWeBelieve.heading}
            </h2>
          </MotionReveal>

          <MotionReveal direction="up" delay={0.15}>
            {/* Interactive framed banner container with spotlight tracking */}
            <SpotlightCard
              spotlightColor="rgba(245, 184, 46, 0.16)"
              className="p-1.5 rounded-2xl border border-white/10 shadow-2xl bg-[#0D1118]/80 backdrop-blur-sm"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                <Image
                  src={whatWeBelieve.image}
                  alt="What We Believe"
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover filter brightness-[0.8] contrast-105 transition-transform duration-700 ease-out hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/90 via-transparent to-transparent" />
                
                {/* Tech watermark badge */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#080B10]/80 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E] animate-pulse" />
                  <span className="text-[11px] font-mono tracking-widest text-[#F5B82E] uppercase">
                    Our Values
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>

        {/* Belief Content Rendered as Natural Paragraphs with Spotlight Card Container */}
        <div className="max-w-3xl mx-auto">
          <MotionReveal direction="up" delay={0.2}>
            <SpotlightCard
              spotlightColor="rgba(245, 184, 46, 0.12)"
              className="rounded-2xl border border-white/10 bg-[#0D1118]/80 p-8 sm:p-12 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#F5B82E]/30"
            >
              <div className="space-y-6 text-base sm:text-lg text-[#9299A5] leading-relaxed">
                {whatWeBelieve.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    onMouseEnter={() => setHoveredPara(idx)}
                    onMouseLeave={() => setHoveredPara(null)}
                    className={`transition-colors duration-200 rounded-lg p-2 -mx-2 ${
                      hoveredPara === idx ? "bg-white/[0.02]" : ""
                    } ${
                      idx === 0
                        ? "text-lg sm:text-xl text-[#F5F5F5] font-normal leading-relaxed"
                        : idx === whatWeBelieve.paragraphs.length - 1
                        ? "text-lg text-[#F5B82E] font-medium pt-2"
                        : ""
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
