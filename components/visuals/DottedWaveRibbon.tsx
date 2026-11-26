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
  dotsPerRow = 45,
  interactive = true,
}: DottedWaveRibbonProps) {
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
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Mouse tracking for subtle tilt / displacement
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    // Scroll modulation
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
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
    window.addEventListener("scroll", handleScroll, { passive: true });
    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    // IntersectionObserver to pause when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let time = 0;

    const render = () => {
      if (isVisible) {
        // Smooth mouse easing
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        ctx.clearRect(0, 0, width, height);

        const mouseNormX = (mouse.x / width - 0.5) * 2; // -1 to 1
        const mouseNormY = (mouse.y / height - 0.5) * 2; // -1 to 1
        const scrollOffset = scrollY * 0.002;

        const effectiveRows = window.innerWidth < 768 ? Math.max(4, Math.floor(rows * 0.7)) : rows;
        const effectiveDots = window.innerWidth < 768 ? Math.max(25, Math.floor(dotsPerRow * 0.7)) : dotsPerRow;

        // Render multi-row undulating dotted ribbon
        for (let r = 0; r < effectiveRows; r++) {
          const rowProgress = r / (effectiveRows - 1 || 1); // 0 (back) to 1 (front)
          const zDepth = 0.4 + rowProgress * 0.6; // depth factor for perspective
          const baseY = height * 0.35 + rowProgress * (height * 0.45);
          
          // Connect subtle dotted ribbon lines
          ctx.beginPath();
          let prevPoint: { x: number; y: number } | null = null;

          for (let d = 0; d < effectiveDots; d++) {
            const xProgress = d / (effectiveDots - 1 || 1); // 0 to 1
            const x = xProgress * width;

            // Undulating multi-harmonic wave formula
            const freq1 = 0.005 + r * 0.0005;
            const freq2 = 0.012;
            const wave1 = Math.sin(x * freq1 + time * 0.02 + r * 0.6 + scrollOffset);
            const wave2 = Math.cos(x * freq2 - time * 0.015 + r * 0.4);
            const wave3 = Math.sin((x * 0.003) + (r * 0.3) + time * 0.01);

            // Subtle mouse reactive deflection
            const dx = x - mouse.x;
            const dy = baseY - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const mouseEffect = Math.max(0, 1 - dist / (width * 0.4)) * 25 * mouseNormY;

            const waveAmplitude = (22 + r * 6) * zDepth;
            const y = baseY + (wave1 * 0.6 + wave2 * 0.3 + wave3 * 0.1) * waveAmplitude + mouseEffect;

            // Draw connecting faint line
            if (prevPoint) {
              ctx.lineTo(x, y);
            } else {
              ctx.moveTo(x, y);
            }
            prevPoint = { x, y };
          }

          // Line stroke
          const strokeAlpha = (0.04 + rowProgress * 0.12).toFixed(3);
          ctx.strokeStyle = `rgba(245, 184, 46, ${strokeAlpha})`;
          ctx.lineWidth = 1 * dpr * zDepth;
          ctx.stroke();

          // Draw dots on ribbon
          for (let d = 0; d < effectiveDots; d++) {
            const xProgress = d / (effectiveDots - 1 || 1);
            const x = xProgress * width;

            const freq1 = 0.005 + r * 0.0005;
            const freq2 = 0.012;
            const wave1 = Math.sin(x * freq1 + time * 0.02 + r * 0.6 + scrollOffset);
            const wave2 = Math.cos(x * freq2 - time * 0.015 + r * 0.4);
            const wave3 = Math.sin((x * 0.003) + (r * 0.3) + time * 0.01);

            const dx = x - mouse.x;
            const dy = baseY - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const mouseEffect = Math.max(0, 1 - dist / (width * 0.4)) * 25 * mouseNormY;

            const waveAmplitude = (22 + r * 6) * zDepth;
            const y = baseY + (wave1 * 0.6 + wave2 * 0.3 + wave3 * 0.1) * waveAmplitude + mouseEffect;

            // Highlight pulses traveling across dots
            const pulse = Math.sin(xProgress * 8 - time * 0.05 + r);
            const isHighlight = pulse > 0.85;

            const dotRadius = (isHighlight ? 2.5 : 1.2 + rowProgress * 1.0) * zDepth;
            const dotAlpha = isHighlight
              ? 0.75
              : Math.min(0.65, 0.15 + rowProgress * 0.35);

            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);

            if (isHighlight) {
              ctx.fillStyle = `rgba(245, 184, 46, ${dotAlpha})`;
              ctx.shadowColor = "#F5B82E";
              ctx.shadowBlur = 6 * zDepth;
            } else {
              ctx.fillStyle = `rgba(220, 225, 235, ${dotAlpha * 0.7})`;
              ctx.shadowColor = "transparent";
              ctx.shadowBlur = 0;
            }
            ctx.fill();
          }
          // Reset shadow
          ctx.shadowBlur = 0;
        }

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
      window.removeEventListener("scroll", handleScroll);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
      observer.disconnect();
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
