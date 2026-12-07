import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import MotionReveal from "@/components/ui/MotionReveal";
import { caseStudiesContent } from "@/content/caseStudies";

export default function CaseStudiesIntroSection() {
  const { hero } = caseStudiesContent;

  return (
    <section
      aria-labelledby="case-studies-heading"
      className="relative overflow-hidden bg-[#080B10] py-20 sm:py-28 border-b border-white/5"
    >
      <ParticleNetwork nodeCountDesktop={35} nodeCountMobile={15} className="opacity-30" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <MotionReveal direction="up" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Portfolio
            </span>
            <h1
              id="case-studies-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]"
            >
              {hero.heading}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#9299A5] leading-relaxed max-w-2xl">
              {hero.paragraph}
            </p>
          </MotionReveal>

          <MotionReveal direction="left" delay={0.12} className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]">
              <Image
                src={hero.image}
                alt="Case Studies"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover filter brightness-[0.8] contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/80 via-transparent to-transparent" />
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
