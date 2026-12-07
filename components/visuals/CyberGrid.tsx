"use client";

import React, { useEffect, useRef } from "react";

interface CyberGridProps {
  className?: string;
  gridSize?: number;
  pulseCount?: number;
}

interface Pulse {
  x: number;
  y: number;
  dir: "x" | "y";
  speed: number;
  length: number;
  color: string;
}

export default function CyberGrid({
  className = "",
  gridSize = 52,
  pulseCount = 5,
}: CyberGridProps) {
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

    const pulses: Pulse[] = Array.from({ length: pulseCount }, () => ({
      x: Math.floor((Math.random() * width) / gridSize) * gridSize,
      y: Math.floor((Math.random() * height) / gridSize) * gridSize,
      dir: Math.random() > 0.5 ? "x" : "y",
      speed: (Math.random() * 0.7 + 0.5) * (Math.random() > 0.5 ? 1 : -1),
      length: Math.random() * 40 + 28,
      color: "rgba(245, 184, 46, 0.55)",
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      for (let x = 0; x <= width; x += gridSize) {
        for (let y = 0; y <= height; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        for (const p of pulses) {
          const grad =
            p.dir === "x"
              ? ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y)
              : ctx.createLinearGradient(p.x, p.y - p.length, p.x, p.y);

          grad.addColorStop(0, "transparent");
          grad.addColorStop(1, p.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();

          if (p.dir === "x") {
            ctx.moveTo(p.x - p.length, p.y);
            ctx.lineTo(p.x, p.y);
            p.x += p.speed;
            if (p.x > width + p.length) p.x = -p.length;
            if (p.x < -p.length) p.x = width + p.length;
          } else {
            ctx.moveTo(p.x, p.y - p.length);
            ctx.lineTo(p.x, p.y);
            p.y += p.speed;
            if (p.y > height + p.length) p.y = -p.length;
            if (p.y < -p.length) p.y = height + p.length;
          }
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        isRunning = false;
        return;
      }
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
  }, [gridSize, pulseCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
