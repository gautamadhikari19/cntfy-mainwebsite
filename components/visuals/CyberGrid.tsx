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
  gridSize = 48,
  pulseCount = 6,
}: CyberGridProps) {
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

    const pulses: Pulse[] = [];
    for (let i = 0; i < pulseCount; i++) {
      pulses.push({
        x: Math.floor((Math.random() * width) / gridSize) * gridSize,
        y: Math.floor((Math.random() * height) / gridSize) * gridSize,
        dir: Math.random() > 0.5 ? "x" : "y",
        speed: (Math.random() * 0.8 + 0.6) * (Math.random() > 0.5 ? 1 : -1),
        length: Math.random() * 40 + 30,
        color: "rgba(245, 184, 46, 0.6)",
      });
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener("resize", handleResize);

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

      // 1. Draw Subtle Grid Lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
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

      // 2. Draw Subtle Dots at Intersections
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      for (let x = 0; x <= width; x += gridSize) {
        for (let y = 0; y <= height; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Draw and Update Moving Light Pulses on Grid
      if (!prefersReducedMotion) {
        for (const p of pulses) {
          const grad =
            p.dir === "x"
              ? ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y)
              : ctx.createLinearGradient(p.x, p.y - p.length, p.x, p.y);

          grad.addColorStop(0, "transparent");
          grad.addColorStop(1, p.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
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

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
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
