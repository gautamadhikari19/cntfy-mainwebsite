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
    if (!scrollContainerRef.current) return;
    const scrollAmount = 260;
    scrollContainerRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Control Bar: Previous, Next & Play/Pause */}
      <div className="flex items-center justify-end gap-2 mb-4 px-4 sm:px-6">
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111720]/90 p-1 backdrop-blur-sm shadow-md">
          <button
            type="button"
            onClick={() => handleManualStep("prev")}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 active:scale-90 transition-all"
            aria-label="Previous partners"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 active:scale-95 transition-all"
            aria-label={isPlaying ? "Pause logo carousel" : "Play logo carousel"}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" />
                <span className="font-mono text-[11px]">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                <span className="font-mono text-[11px]">Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleManualStep("next")}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 active:scale-90 transition-all"
            aria-label="Next partners"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Static wrapped grid for users who prefer reduced motion */}
      <div className="hidden motion-reduce:grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 px-4">
        {logos.map((logo) => (
          <div
            key={`reduced-${logo.id}`}
            className="flex h-20 items-center justify-center rounded-lg border border-white/10 bg-[#FFFFFF] p-3 shadow-sm"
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

      {/* Smooth Marquee Track for standard motion */}
      <div
        ref={scrollContainerRef}
        className="group relative flex w-full overflow-x-auto scrollbar-none motion-reduce:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          className={`flex shrink-0 items-center gap-6 py-2 ${
            isPlaying
              ? "animate-marquee group-hover:[animation-play-state:paused]"
              : "[animation-play-state:paused]"
          }`}
        >
          {logos.map((logo) => (
            <div
              key={`logo-primary-${logo.id}`}
              className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-3.5 transition-all duration-300 hover:border-[#F5B82E]/50 hover:bg-white hover:-translate-y-1 hover:shadow-[0_8px_20px_-6px_rgba(245,184,46,0.25)] shadow-sm"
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

        {/* Aria-hidden clone for seamless infinite loop */}
        <div
          aria-hidden="true"
          className={`flex shrink-0 items-center gap-6 py-2 ml-6 ${
            isPlaying
              ? "animate-marquee group-hover:[animation-play-state:paused]"
              : "[animation-play-state:paused]"
          }`}
        >
          {logos.map((logo) => (
            <div
              key={`logo-clone-${logo.id}`}
              className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-3.5 transition-all duration-300 hover:border-[#F5B82E]/50 hover:bg-white hover:-translate-y-1 hover:shadow-[0_8px_20px_-6px_rgba(245,184,46,0.25)] shadow-sm"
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
  );
}
