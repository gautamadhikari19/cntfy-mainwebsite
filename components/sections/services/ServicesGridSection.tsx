import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { servicesContent } from "@/content/services";

export default function ServicesGridSection() {
  const { services } = servicesContent;

  return (
    <section className="bg-[#0D1118] py-20 sm:py-28 relative">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#111720] overflow-hidden transition-all duration-300 hover:border-[#F5B82E]/40 hover:-translate-y-1 shadow-lg"
            >
              {/* Image Container with duotone/dark overlay */}
              <div className="relative h-60 w-full overflow-hidden border-b border-white/5 bg-[#080B10]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover filter brightness-[0.7] contrast-110 transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-full bg-[#080B10]/80 px-3 py-1 border border-white/10 text-xs font-mono text-[#F5B82E]">
                  0{index + 1}
                </div>
              </div>

              {/* Service Details */}
              <div className="flex flex-col flex-1 p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F5F5] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9299A5] leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
