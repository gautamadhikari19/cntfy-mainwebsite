"use client";

import React, { useEffect, useRef } from "react";

interface DottedWaveRibbonProps {
  className?: string;
  rows?: number;
  dotsPerRow?: number;
  interactive?: boolean;
}

export default function DottedWaveRibbon({
  className = "",
  rows = 7,
  dotsPerRow = 44,
  interactive = true,
}: DottedWaveRibbonProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let isRunning = false;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.parentElement?.clientWidth || 600;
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

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    let scrollY = window.scrollY || 0;
    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    let time = 0;

    const drawFrame = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const mouseNormY = (mouse.y / (height || 1) - 0.5) * 2;
      const scrollOffset = scrollY * 0.002;

      const effectiveRows = window.innerWidth < 768 ? Math.max(4, Math.floor(rows * 0.7)) : rows;
      const effectiveDots = window.innerWidth < 768 ? Math.max(24, Math.floor(dotsPerRow * 0.7)) : dotsPerRow;

      for (let r = 0; r < effectiveRows; r++) {
        const rowProgress = r / (effectiveRows - 1 || 1);
        const zDepth = 0.4 + rowProgress * 0.6;
        const baseY = height * 0.35 + rowProgress * (height * 0.45);
        const waveAmplitude = (22 + r * 6) * zDepth;

        // Precompute row Y positions once per row
        const ys: number[] = new Array(effectiveDots);
        const xs: number[] = new Array(effectiveDots);

        ctx.beginPath();
        for (let d = 0; d < effectiveDots; d++) {
          const xProgress = d / (effectiveDots - 1 || 1);
          const x = xProgress * width;
          xs[d] = x;

          const freq1 = 0.005 + r * 0.0005;
          const freq2 = 0.012;
          const wave1 = Math.sin(x * freq1 + time * 0.02 + r * 0.6 + scrollOffset);
          const wave2 = Math.cos(x * freq2 - time * 0.015 + r * 0.4);
          const wave3 = Math.sin(x * 0.003 + r * 0.3 + time * 0.01);

          const dx = x - mouse.x;
          const dy = baseY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const mouseEffect = Math.max(0, 1 - dist / (width * 0.4)) * 24 * mouseNormY;

          const y = baseY + (wave1 * 0.6 + wave2 * 0.3 + wave3 * 0.1) * waveAmplitude + mouseEffect;
          ys[d] = y;

          if (d === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const strokeAlpha = (0.04 + rowProgress * 0.11).toFixed(3);
        ctx.strokeStyle = `rgba(245, 184, 46, ${strokeAlpha})`;
        ctx.lineWidth = 1 * zDepth;
        ctx.stroke();

        // Draw dots cleanly without shadowBlur bottleneck
        for (let d = 0; d < effectiveDots; d++) {
          const xProgress = d / (effectiveDots - 1 || 1);
          const pulse = Math.sin(xProgress * 8 - time * 0.05 + r);
          const isHighlight = pulse > 0.85;

          const dotRadius = (isHighlight ? 2.4 : 1.15 + rowProgress * 0.9) * zDepth;
          const dotAlpha = isHighlight ? 0.78 : Math.min(0.6, 0.15 + rowProgress * 0.35);

          if (isHighlight) {
            ctx.beginPath();
            ctx.arc(xs[d], ys[d], dotRadius * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(245, 184, 46, 0.18)";
            ctx.fill();

            ctx.beginPath();
            ctx.arc(xs[d], ys[d], dotRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 184, 46, ${dotAlpha})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(xs[d], ys[d], dotRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 225, 235, ${dotAlpha * 0.7})`;
            ctx.fill();
          }
        }
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        isRunning = false;
        return;
      }
      time += 1;
      drawFrame();
      animId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!isRunning && isVisible && !document.hidden) {
        isRunning = true;
        animId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      isRunning = false;
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove, { passive: true });
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (prefersReducedMotion) drawFrame();
    });
    if (parent) resizeObserver.observe(parent);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handleMotionChange);

    drawFrame();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handleMotionChange);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [rows, dotsPerRow, interactive]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
