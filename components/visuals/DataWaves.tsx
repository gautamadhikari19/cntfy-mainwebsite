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

    let animationFrameId = 0;
    let isVisible = true;
    let isRunning = false;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.parentElement?.clientWidth || 800;
    let height = canvas.parentElement?.clientHeight || 400;

    const resizeCanvas = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || width;
      height = canvas.parentElement.clientHeight || height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let step = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let l = 0; l < linesCount; l++) {
        const lineOffset = l * (Math.PI / linesCount);
        const yBase = height * 0.5 + Math.sin(step * 0.5 + l) * 18;
        const opacity = 0.08 + (l / linesCount) * 0.14;

        ctx.strokeStyle = `rgba(245, 184, 46, ${opacity})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();

        for (let x = 0; x <= width; x += 14) {
          const y =
            yBase +
            Math.sin(x * 0.005 + step + lineOffset) * 42 +
            Math.cos(x * 0.012 - step * 0.8) * 18;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        isRunning = false;
        return;
      }
      step += 0.014;
      drawFrame();
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!isRunning && isVisible && !document.hidden) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      isRunning = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (prefersReducedMotion) drawFrame();
    });
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame();
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handleMotionChange);

    drawFrame();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handleMotionChange);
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
