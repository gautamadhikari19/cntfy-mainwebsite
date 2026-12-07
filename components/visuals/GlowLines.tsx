"use client";

import React from "react";

export default function GlowLines({ className = "" }: { className?: string }) {
  const bars = [25, 45, 70, 35, 60, 85, 40, 65, 30, 75, 50, 80, 45, 65, 35, 55];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Vertical hairline telemetry dividers */}
      <div className="absolute inset-0 flex justify-around opacity-20">
        <div className="h-full w-px bg-gradient-to-b from-transparent via-[#F5B82E]/50 to-transparent" />
        <div className="h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        <div className="h-full w-px bg-gradient-to-b from-transparent via-[#F5B82E]/50 to-transparent" />
        <div className="h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        <div className="h-full w-px bg-gradient-to-b from-transparent via-[#F5B82E]/50 to-transparent" />
      </div>

      {/* Equalizer waveform bars along lower edge */}
      <div className="absolute inset-x-0 bottom-0 h-24 flex items-end justify-center gap-2 sm:gap-3 opacity-15 px-4">
        {bars.map((height, i) => (
          <div
            key={i}
            className="w-1 rounded-t bg-gradient-to-t from-transparent via-[#F5B82E]/40 to-[#F5B82E]"
            style={{
              height: `${height}%`,
              animation: `equalizerBounce ${2.2 + (i % 4) * 0.45}s ease-in-out infinite alternate`,
              animationDelay: `${(i % 5) * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
