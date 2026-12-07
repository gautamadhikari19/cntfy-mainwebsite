"use client";

import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import AnalyticsAbstract from "@/components/visuals/AnalyticsAbstract";
import DataWaves from "@/components/visuals/DataWaves";
import { homeContent } from "@/content/home";

export default function AboutSection() {
  const { about } = homeContent;

  return (
    <section
      aria-labelledby="about-heading"
      className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden"
    >
      <DataWaves linesCount={4} className="opacity-35" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, description, secondary paragraph, CTA */}
          <MotionReveal direction="up" className="lg:col-span-7 flex flex-col items-start">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3">
              About Contentify
            </span>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-[#F5F5F5] leading-[1.15]"
            >
              {about.headlinePart1}
              <br />
              <span className="text-[#F5B82E]">{about.headlinePart2}</span>
            </h2>

            <p className="mt-6 text-lg sm:text-xl text-[#F5F5F5] font-normal leading-relaxed">
              {about.description}
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#9299A5] leading-relaxed">
              {about.secondaryParagraph}
            </p>

            <div className="mt-8">
              <Button href={about.cta.href} variant="outline" size="md">
                {about.cta.label}
              </Button>
            </div>
          </MotionReveal>

          {/* Right Column: Data Infrastructure Readout */}
          <MotionReveal direction="left" delay={0.15} className="lg:col-span-5 flex justify-center">
            <AnalyticsAbstract />
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
