"use client";

import React, { useEffect, useRef } from "react";

interface TopographicRadarProps {
  className?: string;
  ringCount?: number;
  interactive?: boolean;
}

export default function TopographicRadar({
  className = "",
  ringCount = 8,
  interactive = true,
}: TopographicRadarProps) {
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
    let width = canvas.parentElement?.clientWidth || 800;
    let height = canvas.parentElement?.clientHeight || 600;

    const center = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
    };

    const resizeCanvas = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || width;
      height = canvas.parentElement.clientHeight || height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      center.targetX = width * 0.5;
      center.targetY = height * 0.5;
    };
    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const offsetFactor = 0.07;
      center.targetX = width * 0.5 + (mouseX - width * 0.5) * offsetFactor;
      center.targetY = height * 0.5 + (mouseY - height * 0.5) * offsetFactor;
    };

    const handleMouseLeave = () => {
      center.targetX = width * 0.5;
      center.targetY = height * 0.5;
    };

    let time = 0;

    const drawFrame = () => {
      center.x += (center.targetX - center.x) * 0.04;
      center.y += (center.targetY - center.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const maxRadius = Math.max(width, height) * 0.62;
      const currentRings = window.innerWidth < 768 ? Math.max(5, Math.floor(ringCount * 0.7)) : ringCount;

      for (let i = 0; i < currentRings; i++) {
        const speed = 0.0007;
        const cycleOffset = i / currentRings;
        const progress = (time * speed + cycleOffset) % 1;
        const currentRadius = progress * maxRadius;
        if (currentRadius <= 5) continue;

        const segments = 64;
        ctx.beginPath();

        for (let s = 0; s <= segments; s++) {
          const angle = (s / segments) * Math.PI * 2;
          const wave1 = Math.sin(angle * 4 + time * 0.015 + i * 0.8) * (7 + i * 1.8);
          const wave2 = Math.cos(angle * 7 - time * 0.02) * (4 + i * 1.3);
          const wave3 = Math.sin(angle * 2 + time * 0.008) * 10;
          const rOffset = wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2;

          const r = Math.max(0, currentRadius + rOffset);
          const px = center.x + Math.cos(angle) * r;
          const py = center.y + Math.sin(angle) * r;

          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        const alphaFade = Math.sin(progress * Math.PI);
        const baseAlpha = 0.07 + alphaFade * 0.16;

        if (i % 2 === 0) {
          ctx.strokeStyle = `rgba(245, 184, 46, ${(baseAlpha * 1.15).toFixed(3)})`;
          ctx.lineWidth = 1.15;
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(baseAlpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.85;
        }
        ctx.stroke();

        if (i % 3 === 0 && progress > 0.2 && progress < 0.8) {
          const pingAngle = time * 0.01 + i * 1.5;
          const pingX = center.x + Math.cos(pingAngle) * currentRadius;
          const pingY = center.y + Math.sin(pingAngle) * currentRadius;

          ctx.beginPath();
          ctx.arc(pingX, pingY, 5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(245, 184, 46, 0.2)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pingX, pingY, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(245, 184, 46, 0.85)";
          ctx.fill();
        }
      }

      const corePulse = Math.sin(time * 0.05) * 2.5 + 5.5;
      ctx.beginPath();
      ctx.arc(center.x, center.y, corePulse, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(245, 184, 46, 0.24)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(center.x, center.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#F5B82E";
      ctx.fill();

      const sweepAngle = time * 0.012;
      const sweepRadius = maxRadius * 0.68;
      const sweepX = center.x + Math.cos(sweepAngle) * sweepRadius;
      const sweepY = center.y + Math.sin(sweepAngle) * sweepRadius;

      const sweepGradient = ctx.createLinearGradient(center.x, center.y, sweepX, sweepY);
      sweepGradient.addColorStop(0, "rgba(245, 184, 46, 0.22)");
      sweepGradient.addColorStop(0.5, "rgba(245, 184, 46, 0.06)");
      sweepGradient.addColorStop(1, "rgba(245, 184, 46, 0)");

      ctx.beginPath();
      ctx.moveTo(center.x, center.y);
      ctx.lineTo(sweepX, sweepY);
      ctx.strokeStyle = sweepGradient;
      ctx.lineWidth = 1.4;
      ctx.stroke();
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
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [ringCount, interactive]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
