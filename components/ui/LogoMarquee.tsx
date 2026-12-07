"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

interface Logo {
  id: number;
  src: string;
  alt: string;
}

interface LogoMarqueeProps {
  logos: Logo[];
}

export default function LogoMarquee({ logos }: LogoMarqueeProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleManualStep = (direction: "prev" | "next") => {
    setIsPlaying(false);
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const stepAmount = 280;

    if (direction === "prev" && container.scrollLeft <= 10) {
      container.scrollLeft = container.scrollWidth / 2;
    }

    container.scrollBy({
      left: direction === "next" ? stepAmount : -stepAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full py-2" role="region" aria-label="Partner Logos Carousel">
      {/* Control Bar: Previous, Next & Play/Pause with accessible >=36px hit targets */}
      <div className="flex items-center justify-end gap-2 mb-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#111720] p-1">
          <button
            type="button"
            onClick={() => handleManualStep("prev")}
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
            aria-label="Scroll to previous partners"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-pressed={!isPlaying}
            className="inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
            aria-label={isPlaying ? "Pause partner marquee" : "Play partner marquee"}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-[11px]">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-[11px]">Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleManualStep("next")}
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
            aria-label="Scroll to next partners"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Static wrapped grid for reduced motion preference */}
      <div className="hidden motion-reduce:grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {logos.map((logo) => (
          <div
            key={`reduced-${logo.id}`}
            className="flex h-20 items-center justify-center rounded-lg border border-white/10 bg-white/95 p-3"
          >
            <div className="relative h-12 w-28">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Seamless Marquee Track */}
      <div
        ref={scrollContainerRef}
        className="group relative flex w-full overflow-x-auto no-scrollbar motion-reduce:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {/* Single wrapper holding two identical tracks so translateX(-50%) loops seamlessly */}
        <div
          className={`flex w-max shrink-0 items-center py-2 ${
            isPlaying
              ? "animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              : "[animation-play-state:paused]"
          }`}
        >
          <div className="flex shrink-0 items-center gap-5 pr-5">
            {logos.map((logo) => (
              <div
                key={`logo-primary-${logo.id}`}
                className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.96] p-3.5 transition-colors duration-200 hover:border-[#F5B82E]/60 hover:bg-white"
              >
                <div className="relative h-12 w-28 sm:w-36">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    sizes="(max-width: 640px) 112px, 144px"
                    className="object-contain filter grayscale contrast-125 transition-all duration-300 hover:filter-none hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="flex shrink-0 items-center gap-5 pr-5">
            {logos.map((logo) => (
              <div
                key={`logo-clone-${logo.id}`}
                className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.96] p-3.5 transition-colors duration-200 hover:border-[#F5B82E]/60 hover:bg-white"
              >
                <div className="relative h-12 w-28 sm:w-36">
                  <Image
                    src={logo.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 112px, 144px"
                    className="object-contain filter grayscale contrast-125 transition-all duration-300 hover:filter-none hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
