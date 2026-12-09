"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const initLenis = () => {
      if (mediaQuery.matches) {
        lenisRef.current?.destroy();
        lenisRef.current = null;
        return;
      }

      if (lenisRef.current) return;

      const lenis = new Lenis({
        lerp: 0.09,
        duration: 1.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        autoRaf: true,
        anchors: { offset: -96 },
        stopInertiaOnNavigate: true,
      });

      lenisRef.current = lenis;
    };

    initLenis();

    const handleMotionChange = () => {
      initLenis();
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll momentum cleanly when navigating between App Router pages
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (window.location.hash) {
      const target = document.querySelector<HTMLElement>(window.location.hash);
      if (target && lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -96 });
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}
