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
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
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
      return;
    }

    let rafId: number;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1400;
          const startTimestamp = performance.now();

          const step = (currentTime: number) => {
            const progress = Math.min((currentTime - startTimestamp) / duration, 1);
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(easeOutProgress * value));

            if (progress < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              setDisplayValue(value);
            }
          };

          rafId = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, hasAnimated]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center sm:items-start text-center sm:text-left py-2"
    >
      <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5B82E] tracking-tight tabular-nums">
        {displayValue}
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-xs sm:text-sm uppercase tracking-wider text-[#9299A5] font-medium max-w-[180px] leading-snug">
        {label}
      </div>
    </div>
  );
}
