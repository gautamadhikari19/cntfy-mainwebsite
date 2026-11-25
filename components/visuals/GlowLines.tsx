"use client";

import React from "react";

export default function GlowLines({ className = "" }: { className?: string }) {
  // Waveform equalizer bar heights
  const bars = [25, 45, 70, 35, 60, 85, 40, 65, 30, 75, 50, 80, 45, 65, 35, 55];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,184,46,0.08),transparent_70%)]" />

      {/* Vertical glowing telemetry beams */}
      <div className="absolute inset-0 flex justify-around opacity-25">
        <div
          className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse"
          style={{ animationDuration: "3.5s" }}
        />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div
          className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse"
          style={{ animationDuration: "5s" }}
        />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div
          className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse"
          style={{ animationDuration: "4s" }}
        />
      </div>

      {/* Animated Waveform / Equalizer Bars along the background */}
      <div className="absolute inset-x-0 bottom-0 h-28 flex items-end justify-center gap-2 sm:gap-3 opacity-20 px-4">
        {bars.map((height, i) => (
          <div
            key={i}
            className="w-1 rounded-t bg-gradient-to-t from-transparent via-[#F5B82E]/50 to-[#F5B82E] transition-all"
            style={{
              height: `${height}%`,
              animation: `equalizerBounce ${2 + (i % 4) * 0.4}s ease-in-out infinite alternate`,
              animationDelay: `${(i % 5) * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
