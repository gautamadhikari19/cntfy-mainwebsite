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
    <SpotlightCard enableBorderBeam={true} className="flex flex-col justify-between p-6 sm:p-8">
      <div>
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#F5B82E]/20 bg-[#F5B82E]/10 text-[#F5B82E] transition-all duration-300 group-hover:border-[#F5B82E]/60 group-hover:bg-[#F5B82E]/20 group-hover:scale-110">
          <IconComponent className="h-6 w-6 stroke-[1.75]" />
        </div>
        <h3 className="text-xl font-heading font-bold text-[#F5F5F5] transition-colors group-hover:text-[#F5B82E]">
          {title}
        </h3>
        <p className="mt-3 text-sm text-[#9299A5] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center text-xs font-heading font-medium text-[#F5B82E] opacity-80 transition-all duration-200 group-hover:opacity-100">
        <span className="mr-1">Explore</span>
        <span className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
      </div>
    </SpotlightCard>
  );
}
