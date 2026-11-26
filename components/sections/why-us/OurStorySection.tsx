"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import DottedWaveRibbon from "@/components/visuals/DottedWaveRibbon";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { whyUsContent } from "@/content/whyUs";

export default function OurStorySection() {
  const { ourStory } = whyUsContent;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#0D1118] py-20 sm:py-28 relative border-b border-white/5 overflow-hidden">
      {/* Animated undulating multi-row dotted wave ribbon background */}
      <DottedWaveRibbon
        rows={8}
        dotsPerRow={50}
        interactive={true}
        className="opacity-40"
      />

      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#F5B82E]/5 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading is over the left image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <MotionReveal direction="up" className="mb-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-2 block">
                Origin & Growth
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5]">
                {ourStory.heading}
              </h2>
            </MotionReveal>

            {/* Left Visual Panel with Spotlight Card Hover Glow */}
            <MotionReveal direction="up" delay={0.15}>
              <SpotlightCard
                spotlightColor="rgba(245, 184, 46, 0.15)"
                className="p-1 rounded-2xl border border-white/10 shadow-2xl bg-[#111720]/80 backdrop-blur-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src={ourStory.image}
                    alt="Our Story"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover filter brightness-[0.75] contrast-110 transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118] via-transparent to-transparent opacity-60" />
                  
                  {/* Subtle corner tech badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#080B10]/80 px-3 py-1 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E] animate-ping" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#F5B82E]">
                      Gurugram, HQ
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Founded Feature Card with Spotlight Hover & Border Glow */}
              <SpotlightCard
                spotlightColor="rgba(245, 184, 46, 0.14)"
                className="mt-6 rounded-xl border border-white/10 bg-[#111720]/90 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-[#F5B82E]/40 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#F5B82E] block">
                    Founded 2018
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F5B82E]/80" />
                </div>
                <p className="text-sm text-[#9299A5] leading-relaxed">
                  Pioneering algorithmic performance marketing & data-driven client growth across India.
                </p>
              </SpotlightCard>
            </MotionReveal>
          </div>

          {/* Right Column: Story paragraphs with interactive hover micro-interactions */}
          <div className="lg:col-span-7 lg:pt-14">
            <div className="space-y-6">
              {ourStory.paragraphs.map((p, idx) => (
                <MotionReveal
                  key={idx}
                  direction="up"
                  delay={0.12 + idx * 0.08}
                >
                  <div
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`relative rounded-xl p-5 sm:p-6 transition-all duration-300 border ${
                      hoveredIndex === idx
                        ? "bg-[#111720]/80 border-[#F5B82E]/30 translate-x-1.5 shadow-lg shadow-black/20"
                        : "bg-transparent border-transparent hover:border-white/5"
                    }`}
                  >
                    {/* Left accent bar appearing on hover */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#F5B82E] transition-opacity duration-300 ${
                        hoveredIndex === idx ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <p
                      className={
                        idx === 0
                          ? "text-xl sm:text-2xl text-[#F5F5F5] font-medium leading-relaxed"
                          : "text-base sm:text-lg text-[#9299A5] leading-relaxed"
                      }
                    >
                      {p}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
