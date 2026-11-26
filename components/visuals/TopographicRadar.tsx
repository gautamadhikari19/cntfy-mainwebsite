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

    let animId: number;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Center state with mouse-reactive drift/parallax
    const center = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      // Parallax drift away/towards cursor
      const offsetFactor = 0.08;
      center.targetX = width * 0.5 + (mouseX - width * 0.5) * offsetFactor;
      center.targetY = height * 0.5 + (mouseY - height * 0.5) * offsetFactor;
    };

    const handleMouseLeave = () => {
      center.targetX = width * 0.5;
      center.targetY = height * 0.5;
    };

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener("resize", handleResize);
    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let time = 0;
    const maxRadius = Math.max(width, height) * 0.65;

    const render = () => {
      if (isVisible) {
        // Easing center toward target
        center.x += (center.targetX - center.x) * 0.04;
        center.y += (center.targetY - center.y) * 0.04;

        ctx.clearRect(0, 0, width, height);

        const currentRings = window.innerWidth < 768 ? Math.max(5, Math.floor(ringCount * 0.7)) : ringCount;

        // Render expanding concentric pulse rings
        for (let i = 0; i < currentRings; i++) {
          // Continuous loop of expanding rings
          const speed = 0.0007;
          const cycleOffset = i / currentRings;
          const progress = (time * speed + cycleOffset) % 1; // 0 to 1

          const currentRadius = progress * maxRadius;
          if (currentRadius <= 5) continue;

          // Topographic undulating perimeter using trigonometric harmonics
          const segments = 72;
          ctx.beginPath();

          for (let s = 0; s <= segments; s++) {
            const angle = (s / segments) * Math.PI * 2;

            // Topographic wave disturbance
            const wave1 = Math.sin(angle * 4 + time * 0.015 + i * 0.8) * (8 + i * 2);
            const wave2 = Math.cos(angle * 7 - time * 0.02) * (5 + i * 1.5);
            const wave3 = Math.sin(angle * 2 + time * 0.008) * 12;
            const rOffset = wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2;

            const r = Math.max(0, currentRadius + rOffset);
            const px = center.x + Math.cos(angle) * r;
            const py = center.y + Math.sin(angle) * r;

            if (s === 0) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.closePath();

          // Fade out as ring expands outwards
          const alphaFade = Math.sin(progress * Math.PI); // 0 at start, 1 in middle, 0 at outer edge
          const baseAlpha = 0.08 + alphaFade * 0.18;

          // Accent ring styling
          const isGoldAccent = i % 2 === 0;
          if (isGoldAccent) {
            ctx.strokeStyle = `rgba(245, 184, 46, ${(baseAlpha * 1.2).toFixed(3)})`;
            ctx.lineWidth = 1.2;
          } else {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(baseAlpha * 0.7).toFixed(3)})`;
            ctx.lineWidth = 0.9;
          }
          ctx.stroke();

          // Small telemetry radar pings on every other ring
          if (i % 3 === 0 && progress > 0.2 && progress < 0.8) {
            const pingAngle = time * 0.01 + i * 1.5;
            const pingR = currentRadius;
            const pingX = center.x + Math.cos(pingAngle) * pingR;
            const pingY = center.y + Math.sin(pingAngle) * pingR;

            ctx.beginPath();
            ctx.arc(pingX, pingY, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(245, 184, 46, 0.8)";
            ctx.shadowColor = "#F5B82E";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        // Radar center core pulse
        const corePulse = Math.sin(time * 0.05) * 3 + 6;
        ctx.beginPath();
        ctx.arc(center.x, center.y, corePulse, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 184, 46, 0.3)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(center.x, center.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#F5B82E";
        ctx.shadowColor = "#F5B82E";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Subtle rotating radar sweep line
        const sweepAngle = time * 0.012;
        const sweepRadius = maxRadius * 0.7;
        const sweepX = center.x + Math.cos(sweepAngle) * sweepRadius;
        const sweepY = center.y + Math.sin(sweepAngle) * sweepRadius;

        const sweepGradient = ctx.createLinearGradient(center.x, center.y, sweepX, sweepY);
        sweepGradient.addColorStop(0, "rgba(245, 184, 46, 0.25)");
        sweepGradient.addColorStop(0.5, "rgba(245, 184, 46, 0.08)");
        sweepGradient.addColorStop(1, "rgba(245, 184, 46, 0)");

        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(sweepX, sweepY);
        ctx.strokeStyle = sweepGradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (!prefersReducedMotion) {
          time += 1;
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
      observer.disconnect();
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
