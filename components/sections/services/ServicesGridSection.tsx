import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MotionReveal from "@/components/ui/MotionReveal";
import { servicesContent } from "@/content/services";

export default function ServicesGridSection() {
  const { services } = servicesContent;

  return (
    <section aria-label="Services Directory" className="bg-[#0D1118] py-20 sm:py-28 relative">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <MotionReveal key={service.id} direction="up" delay={(index % 2) * 0.08} className="h-full">
              <SpotlightCard className="flex flex-col overflow-hidden h-full">
                {/* Image Container */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden border-b border-white/10 bg-[#080B10]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover filter brightness-[0.78] contrast-105 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111720]/70 via-transparent to-transparent" />
                </div>

                {/* Service Details */}
                <div className="flex flex-col flex-1 p-6 sm:p-8">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#F5B82E] shrink-0">
                      0{index + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F5F5] transition-colors group-hover:text-[#F5B82E]">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#9299A5] leading-relaxed flex-1">
                    {service.description}
                  </p>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
