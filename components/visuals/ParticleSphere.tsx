"use client";

import React, { useEffect, useRef } from "react";

interface ParticleSphereProps {
  className?: string;
  pointsCount?: number;
  radius?: number;
  rotationSpeed?: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export default function ParticleSphere({
  className = "",
  pointsCount = 420,
  radius = 160,
  rotationSpeed = 0.004,
}: ParticleSphereProps) {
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
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Generate points on sphere using Fibonacci spiral
    const points: Point3D[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    const actualRadius = Math.min(width, height) * 0.38;

    for (let i = 0; i < pointsCount; i++) {
      const y = 1 - (i / (pointsCount - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      points.push({
        x: x * actualRadius,
        y: y * actualRadius,
        z: z * actualRadius,
      });
    }

    let angleX = 0.2;
    let angleY = 0.3;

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

      const centerX = width / 2;
      const centerY = height / 2;

      if (!prefersReducedMotion) {
        angleY += rotationSpeed;
        angleX += rotationSpeed * 0.4;
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Rotate and project points
      const projected = points.map((p) => {
        // Rotate around Y axis
        let x1 = p.x * cosY + p.z * sinY;
        let z1 = -p.x * sinY + p.z * cosY;

        // Rotate around X axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Depth perspective scale
        const fov = 400;
        const scale = fov / (fov + z2);
        const x2d = centerX + x1 * scale;
        const y2d = centerY + y2 * scale;

        return {
          x: x2d,
          y: y2d,
          z: z2,
          scale,
        };
      });

      // Sort by Z for proper depth rendering
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        // Alpha based on depth: back particles dimmer, front particles brighter
        const alpha = Math.max(0.12, Math.min(0.9, (p.z + actualRadius) / (2 * actualRadius)));
        const pointSize = Math.max(0.8, 1.8 * p.scale);

        ctx.fillStyle = `rgba(245, 184, 46, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, pointSize, 0, Math.PI * 2);
        ctx.fill();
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
  }, [pointsCount, radius, rotationSpeed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
