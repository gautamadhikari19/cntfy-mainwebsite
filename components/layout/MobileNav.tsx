"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { siteConfig } from "@/content/site";
import Button from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080B10]/95 backdrop-blur-2xl md:hidden"
        >
          {/* Top Bar with Close Button */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="flex h-20 items-center justify-between border-b border-white/10 px-6"
          >
            <span className="font-heading text-lg font-bold text-[#F5F5F5]">
              Menu
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-lg p-2 text-[#9299A5] hover:text-[#F5F5F5] hover:bg-white/5 active:scale-95 transition-all"
            >
              <X className="h-6 w-6" />
            </button>
          </motion.div>

          {/* Nav Links with Staggered Entrance */}
          <nav className="flex flex-col gap-2 px-6 py-8" ref={drawerRef}>
            {siteConfig.navigation.map((item, idx) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.08 + idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block rounded-lg px-4 py-3 font-heading text-xl font-medium transition-colors ${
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
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.3 }}
            className="border-t border-white/10 p-6"
          >
            <Button
              href="/contact-us"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              Get in Touch
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
