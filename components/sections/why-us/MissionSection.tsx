"use client";

import React from "react";
import Container from "@/components/ui/Container";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import MotionReveal from "@/components/ui/MotionReveal";
import { whyUsContent } from "@/content/whyUs";

export default function MissionSection() {
  const { hero } = whyUsContent;

  return (
    <section className="relative overflow-hidden bg-[#080B10] py-24 sm:py-32 border-b border-white/5">
      <ParticleNetwork nodeCountDesktop={45} nodeCountMobile={18} className="opacity-40" />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#F5B82E]/5 blur-[140px]"
      />

      <Container className="relative z-10">
        <MotionReveal direction="up" className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111720]/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#F5B82E] animate-pulse" />
            <span className="text-xs sm:text-sm font-medium tracking-wide text-[#F5B82E] uppercase">
              Why Us
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]">
            {hero.heading}
          </h1>

          <div className="mt-8 space-y-5 text-lg sm:text-xl text-[#9299A5] leading-relaxed">
            {hero.paragraphs.map((para, i) => (
              <p
                key={i}
                className={i === 0 ? "text-[#F5F5F5] font-medium leading-relaxed" : ""}
              >
                {para}
              </p>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
