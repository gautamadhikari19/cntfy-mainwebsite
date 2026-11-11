"use client";

import React from "react";

export default function GlowLines({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,184,46,0.06),transparent_70%)]" />
      <div className="absolute inset-0 flex justify-around opacity-20">
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse" style={{ animationDuration: "4s" }} />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse" style={{ animationDuration: "6s" }} />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#F5B82E] to-transparent animate-pulse" style={{ animationDuration: "5s" }} />
      </div>
    </div>
  );
}
