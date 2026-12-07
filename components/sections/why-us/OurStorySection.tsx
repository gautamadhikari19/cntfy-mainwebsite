"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import DottedWaveRibbon from "@/components/visuals/DottedWaveRibbon";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { whyUsContent } from "@/content/whyUs";

export default function OurStorySection() {
  const { ourStory } = whyUsContent;

  return (
    <section
      aria-labelledby="our-story-heading"
      className="bg-[#0D1118] py-20 sm:py-28 relative border-b border-white/5 overflow-hidden"
    >
      <DottedWaveRibbon
        rows={7}
        dotsPerRow={44}
        interactive={true}
        className="opacity-35"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading over the left image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <MotionReveal direction="up" className="mb-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-2 block">
                Origin &amp; Growth
              </span>
              <h2
                id="our-story-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5]"
              >
                {ourStory.heading}
              </h2>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.12}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#111720]">
                <Image
                  src={ourStory.image}
                  alt="Our Story"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover filter brightness-[0.8] contrast-105 transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/75 via-transparent to-transparent" />
              </div>

              <SpotlightCard className="mt-6 p-6 bg-[#111720]/90">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5B82E] block mb-1.5">
                  Founded 2018
                </span>
                <p className="text-sm text-[#9299A5] leading-relaxed">
                  Pioneering algorithmic performance marketing &amp; data-driven client growth across India.
                </p>
              </SpotlightCard>
            </MotionReveal>
          </div>

          {/* Right Column: Clean Editorial Narrative */}
          <MotionReveal
            direction="up"
            delay={0.15}
            className="lg:col-span-7 lg:pt-14"
          >
            <div className="border-l border-white/10 pl-6 sm:pl-8 space-y-6">
              {ourStory.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "text-xl sm:text-2xl text-[#F5F5F5] font-medium leading-relaxed"
                      : "text-base sm:text-lg text-[#9299A5] leading-relaxed"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
