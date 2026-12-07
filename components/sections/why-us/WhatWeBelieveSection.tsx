"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import TopographicRadar from "@/components/visuals/TopographicRadar";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { whyUsContent } from "@/content/whyUs";

export default function WhatWeBelieveSection() {
  const { whatWeBelieve } = whyUsContent;

  return (
    <section
      aria-labelledby="what-we-believe-heading"
      className="bg-[#080B10] py-20 sm:py-28 relative overflow-hidden"
    >
      <TopographicRadar
        ringCount={8}
        interactive={true}
        className="opacity-35"
      />

      <Container className="relative z-10">
        {/* Section Heading & Banner Image */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <MotionReveal direction="up">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Core Philosophy
            </span>
            <h2
              id="what-we-believe-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5] mb-8"
            >
              {whatWeBelieve.heading}
            </h2>
          </MotionReveal>

          <MotionReveal direction="up" delay={0.12}>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]">
              <Image
                src={whatWeBelieve.image}
                alt="What We Believe"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover filter brightness-[0.82] contrast-105 transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/85 via-transparent to-transparent" />
            </div>
          </MotionReveal>
        </div>

        {/* Continuous Editorial Prose */}
        <div className="max-w-3xl mx-auto">
          <MotionReveal direction="up" delay={0.18}>
            <SpotlightCard className="p-8 sm:p-12 bg-[#0D1118]/90 backdrop-blur-sm">
              <div className="space-y-6 text-base sm:text-lg text-[#9299A5] leading-relaxed">
                {whatWeBelieve.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-lg sm:text-xl text-[#F5F5F5] font-normal leading-relaxed"
                        : idx === whatWeBelieve.paragraphs.length - 1
                        ? "text-lg text-[#F5B82E] font-medium pt-2"
                        : ""
                    }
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
