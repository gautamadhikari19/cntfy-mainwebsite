"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableBorderBeam?: boolean;
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(245, 184, 46, 0.12)",
  enableBorderBeam = false,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#111720] transition-all duration-300 hover:border-[#F5B82E]/40 hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(245,184,46,0.18)] ${className}`}
      {...props}
    >
      {/* Optional Traveling Border Beam */}
      {enableBorderBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 320deg, #F5B82E 360deg)",
            animation: "spin 4s linear infinite",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />
      )}

      {/* Radial Spotlight Overlay following mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(450px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />

      {/* Surface illumination border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl border border-[#F5B82E]/40 transition-opacity duration-300"
        style={{
          opacity: opacity * 0.7,
          maskImage: `radial-gradient(280px circle at ${position.x}px ${position.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(280px circle at ${position.x}px ${position.y}px, black, transparent)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
