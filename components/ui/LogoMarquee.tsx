"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Pause } from "lucide-react";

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

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Play/Pause Control Button */}
      <div className="flex justify-end mb-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111720] px-3 py-1 text-xs text-[#9299A5] hover:text-[#F5B82E] hover:border-[#F5B82E]/40 transition-colors"
          aria-label={isPlaying ? "Pause logo carousel" : "Play logo carousel"}
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Play</span>
            </>
          )}
        </button>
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

      {/* Marquee Track for standard motion */}
      <div
        className="group relative flex w-full overflow-hidden motion-reduce:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div
          className={`flex shrink-0 items-center gap-6 py-2 ${
            isPlaying ? "animate-marquee group-hover:[animation-play-state:paused]" : "[animation-play-state:paused]"
          }`}
        >
          {logos.map((logo) => (
            <div
              key={`logo-primary-${logo.id}`}
              className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-3.5 transition-all duration-300 hover:border-[#F5B82E]/50 hover:bg-white shadow-sm"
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
            isPlaying ? "animate-marquee group-hover:[animation-play-state:paused]" : "[animation-play-state:paused]"
          }`}
        >
          {logos.map((logo) => (
            <div
              key={`logo-clone-${logo.id}`}
              className="flex h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-3.5 transition-all duration-300 hover:border-[#F5B82E]/50 hover:bg-white shadow-sm"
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
