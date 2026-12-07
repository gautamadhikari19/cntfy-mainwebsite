"use client";

import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import GlobeIndiaArcs from "@/components/visuals/GlobeIndiaArcs";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import { homeContent } from "@/content/home";

export default function FinalCtaSection() {
  const { finalCta } = homeContent;

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden"
    >
      <ParticleNetwork
        nodeCountDesktop={38}
        nodeCountMobile={16}
        interactive={true}
        className="opacity-35"
      />

      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]/95 p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(245,184,46,0.08),transparent_55%)]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Text on the Left */}
            <MotionReveal direction="up" className="lg:col-span-7 flex flex-col items-start">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3">
                Start Your Journey
              </span>
              <h2
                id="final-cta-heading"
                className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]"
              >
                {finalCta.headlinePart1}
                <br />
                <span className="text-[#F5B82E]">{finalCta.headlinePart2}</span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#9299A5] leading-relaxed max-w-xl">
                {finalCta.supportingText}
              </p>

              <div className="mt-8">
                <Button href={finalCta.cta.href} variant="primary" size="lg">
                  {finalCta.cta.label}
                </Button>
              </div>
            </MotionReveal>

            {/* 3D Globe Visualization */}
            <MotionReveal
              direction="left"
              delay={0.15}
              className="lg:col-span-5 flex justify-center items-center relative min-h-[300px] sm:min-h-[360px]"
            >
              <GlobeIndiaArcs className="h-[290px] w-[290px] sm:h-[360px] sm:w-[360px]" />
            </MotionReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
