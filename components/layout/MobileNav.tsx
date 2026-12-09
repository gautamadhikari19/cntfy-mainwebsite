"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { siteConfig } from "@/content/site";
import Button from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function MobileNav({
  isOpen,
  onClose,
  returnFocusRef,
}: MobileNavProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move initial focus inside dialog
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          data-lenis-prevent
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#080B10]/95 backdrop-blur-2xl md:hidden"
        >
          {/* Top Bar with Close Button */}
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <span className="font-heading text-lg font-bold text-[#F5F5F5]">
              Menu
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#9299A5] hover:text-[#F5F5F5] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] active:scale-95 transition-all"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Nav Links */}
          <nav aria-label="Mobile Menu Links" className="flex flex-col gap-2 px-6 py-8">
            {siteConfig.navigation.map((item, idx) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: shouldReduceMotion ? 0 : 0.05 + idx * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-lg px-4 py-3 font-heading text-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] ${
                      isActive
                        ? "bg-[#F5B82E]/10 text-[#F5B82E]"
                        : "text-[#F5F5F5] hover:bg-white/5 hover:text-[#F5B82E]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Bottom CTA */}
          <div className="border-t border-white/10 p-6">
            <Button
              href="/contact-us"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              Get in Touch
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
