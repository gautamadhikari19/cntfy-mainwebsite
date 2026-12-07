"use client";

import React from "react";
import { TrendingUp, Share2, Code2, BarChart3, LucideIcon } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Share2,
  Code2,
  BarChart3,
};

export default function ServiceCard({
  title,
  description,
  icon,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon] || TrendingUp;

  return (
    <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 h-full">
      <div>
        <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5B82E]/25 bg-[#F5B82E]/10 text-[#F5B82E] transition-colors duration-200 group-hover:border-[#F5B82E]/50 group-hover:bg-[#F5B82E]/15">
          <IconComponent className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-heading font-bold text-[#F5F5F5] transition-colors duration-200 group-hover:text-[#F5B82E]">
          {title}
        </h3>
        <p className="mt-3 text-sm text-[#9299A5] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center text-xs font-heading font-medium text-[#F5B82E] opacity-85 transition-opacity duration-200 group-hover:opacity-100">
        <span className="mr-1.5">Explore</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </SpotlightCard>
  );
}
