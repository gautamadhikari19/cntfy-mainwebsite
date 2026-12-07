"use client";

import React, { useEffect, useRef } from "react";

interface GlobeIndiaArcsProps {
  className?: string;
  rotationSpeed?: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

// Convert Lat/Lon (in degrees) to 3D Cartesian coordinates on sphere of radius R
function latLonToVector3(lat: number, lon: number, radius: number): Point3D {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return {
    x: -(radius * Math.sin(phi) * Math.cos(theta)),
    y: radius * Math.cos(phi), // Y is up
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

export default function GlobeIndiaArcs({
  className = "",
  rotationSpeed = 0.0035,
}: GlobeIndiaArcsProps) {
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
    let width = canvas.parentElement?.clientWidth || 400;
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

    const globeRadius = Math.min(width, height) * 0.38;

    // 1. India Hub Origin (Gurugram / New Delhi)
    const indiaHub = { name: "India (HQ)", lat: 28.45, lon: 77.02 };

    // 2. Destinations directing across India and out to global markets
    const destinations = [
      // Across India (domestic scalability)
      { name: "Mumbai", lat: 19.07, lon: 72.87, domestic: true },
      { name: "Bengaluru", lat: 12.97, lon: 77.59, domestic: true },
      { name: "Kolkata", lat: 22.57, lon: 88.36, domestic: true },
      // Directing out of India (Global expansion)
      { name: "Dubai", lat: 25.2, lon: 55.27, domestic: false },
      { name: "Singapore", lat: 1.35, lon: 103.82, domestic: false },
      { name: "London", lat: 51.5, lon: -0.12, domestic: false },
      { name: "Frankfurt", lat: 50.11, lon: 8.68, domestic: false },
      { name: "Tokyo", lat: 35.67, lon: 139.65, domestic: false },
      { name: "Sydney", lat: -33.86, lon: 151.2, domestic: false },
      { name: "New York", lat: 40.71, lon: -74.0, domestic: false },
      { name: "San Francisco", lat: 37.77, lon: -122.41, domestic: false },
    ];

    // 3. Generate Land Dots representation (Continents + dense India)
    const landPoints: Point3D[] = [];

    // Dense India peninsula points
    for (let lat = 8; lat <= 32; lat += 2.5) {
      for (let lon = 69; lon <= 89; lon += 2.5) {
        // Approximate triangular bounds of India
        const isNorth = lat > 20 && lon >= 70 && lon <= 88;
        const isCentral = lat > 14 && lat <= 20 && lon >= 73 && lon <= 84;
        const isSouth = lat <= 14 && lon >= 75 && lon <= 80;
        if (isNorth || isCentral || isSouth) {
          landPoints.push(latLonToVector3(lat, lon, globeRadius));
        }
      }
    }

    // World continents grid sample points
    const continentalRegions = [
      // Europe
      { minLat: 36, maxLat: 60, minLon: -10, maxLon: 35, step: 6 },
      // East & Southeast Asia
      { minLat: 10, maxLat: 45, minLon: 95, maxLon: 140, step: 7 },
      // Middle East
      { minLat: 15, maxLat: 35, minLon: 35, maxLon: 65, step: 6 },
      // Africa
      { minLat: -30, maxLat: 30, minLon: 10, maxLon: 45, step: 8 },
      // North America
      { minLat: 25, maxLat: 55, minLon: -125, maxLon: -70, step: 8 },
      // South America
      { minLat: -35, maxLat: 8, minLon: -75, maxLon: -40, step: 8 },
      // Australia
      { minLat: -35, maxLat: -15, minLon: 115, maxLon: 150, step: 7 },
    ];

    continentalRegions.forEach((reg) => {
      for (let lat = reg.minLat; lat <= reg.maxLat; lat += reg.step) {
        for (let lon = reg.minLon; lon <= reg.maxLon; lon += reg.step) {
          landPoints.push(latLonToVector3(lat, lon, globeRadius));
        }
      }
    });

    // 4. Parallels (Latitude rings) & Meridians (Longitude rings)
    const latRings: Point3D[][] = [];
    [-60, -30, 0, 30, 60].forEach((lat) => {
      const ring: Point3D[] = [];
      for (let lon = 0; lon <= 360; lon += 10) {
        ring.push(latLonToVector3(lat, lon, globeRadius));
      }
      latRings.push(ring);
    });

    const lonRings: Point3D[][] = [];
    [0, 60, 120, 180, 240, 300].forEach((lon) => {
      const ring: Point3D[] = [];
      for (let lat = -80; lat <= 80; lat += 10) {
        ring.push(latLonToVector3(lat, lon, globeRadius));
      }
      lonRings.push(ring);
    });

    // 5. Precompute 3D flight arcs from India to each destination
    const indiaVec = latLonToVector3(indiaHub.lat, indiaHub.lon, globeRadius);

    const arcPaths = destinations.map((dest, i) => {
      const destVec = latLonToVector3(dest.lat, dest.lon, globeRadius);
      const pointsCount = 45;
      const points: Point3D[] = [];

      // Calculate distance between points for altitude scaling
      const dx = indiaVec.x - destVec.x;
      const dy = indiaVec.y - destVec.y;
      const dz = indiaVec.z - destVec.z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const maxAltitude = Math.min(distance * 0.45, globeRadius * 0.42);

      for (let step = 0; step <= pointsCount; step++) {
        const t = step / pointsCount;
        // Interpolate on sphere
        const ix = indiaVec.x + (destVec.x - indiaVec.x) * t;
        const iy = indiaVec.y + (destVec.y - indiaVec.y) * t;
        const iz = indiaVec.z + (destVec.z - indiaVec.z) * t;

        const currentLen = Math.sqrt(ix * ix + iy * iy + iz * iz);
        // Parabolic arc curve height out of surface
        const altitude = Math.sin(t * Math.PI) * maxAltitude;
        const scale = (globeRadius + altitude) / (currentLen || 1);

        points.push({
          x: ix * scale,
          y: iy * scale,
          z: iz * scale,
        });
      }

      return {
        dest,
        points,
        pulseOffset: i * 0.09, // Staggered pulses
      };
    });

    // Start with globe oriented showing India prominently (lon: 77° E, lat: 28° N)
    let angleY = -1.25;
    const angleX = 0.35;
    let pulseTime = 0;

    const rotatePoint = (
      p: Point3D,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      centerX: number,
      centerY: number
    ) => {
      // Rotate around Y (longitude)
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;

      // Rotate around X (tilt)
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const fov = 450;
      const scale = fov / (fov + z2);

      return {
        x: centerX + x1 * scale,
        y: centerY - y2 * scale, // Canvas Y is downward, 3D Y is upward
        z: z2,
        scale,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      if (!prefersReducedMotion) {
        angleY += rotationSpeed;
        pulseTime += 0.012;
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Draw Atmospheric Backglow
      const atmosphereGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        globeRadius * 0.7,
        centerX,
        centerY,
        globeRadius * 1.25
      );
      atmosphereGrad.addColorStop(0, "rgba(245, 184, 46, 0.08)");
      atmosphereGrad.addColorStop(0.7, "rgba(245, 184, 46, 0.02)");
      atmosphereGrad.addColorStop(1, "transparent");

      ctx.fillStyle = atmosphereGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Globe Outer Silhouette Rim
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw Wireframe Latitude Rings
      latRings.forEach((ring) => {
        ctx.beginPath();
        let started = false;
        ring.forEach((p) => {
          const pt = rotatePoint(p, cosY, sinY, cosX, sinX, centerX, centerY);
          // Only draw front side of wireframe for clarity
          if (pt.z > -globeRadius * 0.1) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        });
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      });

      // Draw Wireframe Longitude Rings
      lonRings.forEach((ring) => {
        ctx.beginPath();
        let started = false;
        ring.forEach((p) => {
          const pt = rotatePoint(p, cosY, sinY, cosX, sinX, centerX, centerY);
          if (pt.z > -globeRadius * 0.1) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        });
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      });

      // Draw Continental Land Dots
      landPoints.forEach((p) => {
        const pt = rotatePoint(p, cosY, sinY, cosX, sinX, centerX, centerY);
        if (pt.z > -globeRadius * 0.3) {
          const alpha = Math.max(0.15, Math.min(0.85, (pt.z + globeRadius * 0.5) / (globeRadius * 1.5)));
          ctx.fillStyle = `rgba(245, 184, 46, ${alpha * 0.75})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.2 * pt.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Project India Hub
      const indiaPt = rotatePoint(indiaVec, cosY, sinY, cosX, sinX, centerX, centerY);

      // Draw Arcs Out of India
      arcPaths.forEach((arc) => {
        // Project all points along arc
        const projectedArc = arc.points.map((p) =>
          rotatePoint(p, cosY, sinY, cosX, sinX, centerX, centerY)
        );

        // Check if arc is largely visible on front hemisphere
        const avgZ = projectedArc.reduce((sum, p) => sum + p.z, 0) / projectedArc.length;
        if (avgZ > -globeRadius * 0.35) {
          const alpha = Math.max(0.15, Math.min(0.7, (avgZ + globeRadius * 0.5) / globeRadius));

          // Draw the base arc line
          ctx.beginPath();
          ctx.moveTo(projectedArc[0].x, projectedArc[0].y);
          for (let k = 1; k < projectedArc.length; k++) {
            ctx.lineTo(projectedArc[k].x, projectedArc[k].y);
          }
          ctx.strokeStyle = arc.dest.domestic
            ? `rgba(255, 255, 255, ${alpha * 0.4})`
            : `rgba(245, 184, 46, ${alpha * 0.6})`;
          ctx.lineWidth = arc.dest.domestic ? 1 : 1.35;
          ctx.stroke();

          // Draw traveling data signal pulse out of India
          const progress = (pulseTime + arc.pulseOffset) % 1;
          const pulseIndex = Math.floor(progress * (projectedArc.length - 1));
          const pulsePoint = projectedArc[pulseIndex];

          if (pulsePoint && pulsePoint.z > -globeRadius * 0.2) {
            // Pulse glow
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(pulsePoint.x, pulsePoint.y, 2.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(245, 184, 46, 0.9)";
            ctx.beginPath();
            ctx.arc(pulsePoint.x, pulsePoint.y, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Destination node marker
          const endPt = projectedArc[projectedArc.length - 1];
          if (endPt.z > -globeRadius * 0.2) {
            ctx.fillStyle = arc.dest.domestic ? "rgba(255, 255, 255, 0.7)" : "#F5B82E";
            ctx.beginPath();
            ctx.arc(endPt.x, endPt.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Draw Main India Hub Beacon (HQ)
      if (indiaPt.z > -globeRadius * 0.1) {
        // Concentric radar beacon rings pulsing outward from India
        const pingRadius1 = ((pulseTime * 25) % 22) + 3;
        const pingAlpha1 = Math.max(0, 1 - pingRadius1 / 22);

        const pingRadius2 = (((pulseTime * 25) + 11) % 22) + 3;
        const pingAlpha2 = Math.max(0, 1 - pingRadius2 / 22);

        ctx.strokeStyle = `rgba(245, 184, 46, ${pingAlpha1 * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(indiaPt.x, indiaPt.y, pingRadius1, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(245, 184, 46, ${pingAlpha2 * 0.6})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(indiaPt.x, indiaPt.y, pingRadius2, 0, Math.PI * 2);
        ctx.stroke();

        // Central gold beacon dot
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(indiaPt.x, indiaPt.y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#F5B82E";
        ctx.beginPath();
        ctx.arc(indiaPt.x, indiaPt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        // India Label Pill
        ctx.fillStyle = "rgba(8, 11, 16, 0.85)";
        ctx.strokeStyle = "rgba(245, 184, 46, 0.5)";
        ctx.lineWidth = 1;

        const labelText = "INDIA (HQ)";
        ctx.font = "bold 9px monospace";
        const textWidth = ctx.measureText(labelText).width;
        const tagX = indiaPt.x - textWidth / 2 - 6;
        const tagY = indiaPt.y - 18;

        ctx.beginPath();
        ctx.roundRect(tagX, tagY, textWidth + 12, 14, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#F5B82E";
        ctx.fillText(labelText, tagX + 6, tagY + 10);
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        isRunning = false;
        return;
      }
      render();
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        render();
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
      if (prefersReducedMotion) render();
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
        render();
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handleMotionChange);

    render();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, [rotationSpeed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
