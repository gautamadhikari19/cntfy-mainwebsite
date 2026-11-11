"use client";

import React from "react";

export default function AnalyticsAbstract({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full rounded-2xl border border-white/10 bg-[#0D1118]/80 p-6 md:p-8 backdrop-blur-sm overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#F5B82E]/30 ${className}`}
    >
      {/* Subtle radial glow */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F5B82E]/10 blur-3xl animate-pulse" />
      <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#F5B82E]/5 blur-3xl" />

      {/* Decorative Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#F5B82E]/80 animate-ping opacity-75" style={{ animationDuration: "3s" }} />
          <div className="h-3 w-3 rounded-full bg-white/20" />
          <div className="h-3 w-3 rounded-full bg-white/10" />
        </div>
        <div className="h-2 w-24 rounded bg-white/10" />
      </div>

      {/* Grid of Abstract Metric Blocks */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-white/5 bg-[#111720] p-4 transition-transform hover:scale-[1.02]">
          <div className="h-2 w-16 rounded bg-white/20 mb-3" />
          <div className="h-6 w-24 rounded bg-[#F5B82E]/30 mb-2" />
          <div className="h-1.5 w-full rounded bg-white/10" />
        </div>
        <div className="rounded-xl border border-white/5 bg-[#111720] p-4 transition-transform hover:scale-[1.02]">
          <div className="h-2 w-20 rounded bg-white/20 mb-3" />
          <div className="h-6 w-20 rounded bg-white/20 mb-2" />
          <div className="h-1.5 w-3/4 rounded bg-[#F5B82E]/30" />
        </div>
      </div>

      {/* Abstract Wave / Growth Graph */}
      <div className="rounded-xl border border-white/5 bg-[#111720] p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="h-2.5 w-28 rounded bg-white/20" />
          <div className="h-2 w-12 rounded bg-[#F5B82E]/40" />
        </div>
        <div className="h-32 w-full relative flex items-end">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,80 Q50,65 100,70 T200,35 T300,15 L300,100 L0,100 Z"
              fill="url(#goldGradient)"
            />
            <path
              d="M0,80 Q50,65 100,70 T200,35 T300,15"
              fill="none"
              stroke="#F5B82E"
              strokeWidth="2.5"
            />
            {/* Pulsing focal nodes */}
            <circle cx="100" cy="70" r="3.5" fill="#F5B82E" />
            <circle cx="200" cy="35" r="3.5" fill="#F5B82E" />
            <circle cx="300" cy="15" r="4.5" fill="#F5B82E" className="animate-pulse" />
          </svg>
        </div>
        <div className="flex justify-between mt-3 pt-2 border-t border-white/5">
          <div className="h-1.5 w-8 rounded bg-white/10" />
          <div className="h-1.5 w-8 rounded bg-white/10" />
          <div className="h-1.5 w-8 rounded bg-white/10" />
          <div className="h-1.5 w-8 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}
