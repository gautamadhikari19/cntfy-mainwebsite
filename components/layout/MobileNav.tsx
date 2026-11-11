"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080B10]/95 backdrop-blur-xl md:hidden"
    >
      {/* Top Bar with Close Button */}
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <span className="font-heading text-lg font-bold text-[#F5F5F5]">
          Menu
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-[#9299A5] hover:text-[#F5F5F5] hover:bg-white/5"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col gap-2 px-6 py-8" ref={drawerRef}>
        {siteConfig.navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`rounded-lg px-4 py-3 font-heading text-xl font-medium transition-colors ${
                isActive
                  ? "bg-[#F5B82E]/10 text-[#F5B82E]"
                  : "text-[#F5F5F5] hover:bg-white/5 hover:text-[#F5B82E]"
              }`}
            >
              {item.label}
            </Link>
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
    </div>
  );
}
