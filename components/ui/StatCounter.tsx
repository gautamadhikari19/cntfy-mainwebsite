"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({
  value,
  suffix = "",
  label,
}: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      setHasAnimated(true);
      setIsFinished(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1800;
          const startTimestamp = performance.now();

          const step = (currentTime: number) => {
            const progress = Math.min((currentTime - startTimestamp) / duration, 1);
            // Ease out cubic
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(easeOutProgress * value));

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(value);
              setIsFinished(true);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [value, hasAnimated]);

  return (
    <div
      ref={containerRef}
      className="group relative flex flex-col items-center sm:items-start text-center sm:text-left py-4 transition-transform duration-300 hover:scale-105"
    >
      {/* Subtle sonar glow pulse once counter finishes */}
      {isFinished && (
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-xl bg-[#F5B82E]/10 animate-ping opacity-30 pointer-events-none"
          style={{ animationDuration: "2s", animationIterationCount: "2" }}
        />
      )}

      <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5B82E] tracking-tight relative z-10 transition-colors group-hover:text-white">
        {displayValue}
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-xs sm:text-sm uppercase tracking-wider text-[#9299A5] font-medium max-w-[180px] relative z-10">
        {label}
      </div>
    </div>
  );
}
