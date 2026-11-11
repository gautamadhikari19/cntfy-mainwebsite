"use client";

import React, { useEffect, useRef } from "react";

interface DataWavesProps {
  className?: string;
  linesCount?: number;
}

export default function DataWaves({
  className = "",
  linesCount = 4,
}: DataWavesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let step = 0;

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        step += 0.015;
      }

      for (let l = 0; l < linesCount; l++) {
        const lineOffset = l * (Math.PI / linesCount);
        const yBase = height * 0.5 + Math.sin(step * 0.5 + l) * 20;
        const opacity = 0.08 + (l / linesCount) * 0.15;

        ctx.strokeStyle = `rgba(245, 184, 46, ${opacity})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 12) {
          const y =
            yBase +
            Math.sin(x * 0.005 + step + lineOffset) * 45 +
            Math.cos(x * 0.012 - step * 0.8) * 20;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [linesCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
