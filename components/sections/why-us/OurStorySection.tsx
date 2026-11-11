"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import { whyUsContent } from "@/content/whyUs";

export default function OurStorySection() {
  const { ourStory } = whyUsContent;

  return (
    <section className="bg-[#0D1118] py-20 sm:py-28 relative border-b border-white/5">
      <Container>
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

            <MotionReveal direction="up" delay={0.15}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <Image
                  src={ourStory.image}
                  alt="Our Story"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover filter brightness-[0.75] contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118] via-transparent to-transparent opacity-60" />
              </div>
              <div className="mt-6 rounded-xl border border-white/5 bg-[#111720] p-6 shadow-lg">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5B82E] block mb-1">
                  Founded 2018
                </span>
                <p className="text-sm text-[#9299A5]">
                  Pioneering algorithmic performance marketing & data-driven client growth across India.
                </p>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Story paragraphs */}
          <div className="lg:col-span-7 lg:pt-14">
            <MotionReveal direction="up" delay={0.2} className="space-y-6 text-base sm:text-lg text-[#9299A5] leading-relaxed">
              {ourStory.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "text-xl sm:text-2xl text-[#F5F5F5] font-medium leading-relaxed"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </MotionReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
