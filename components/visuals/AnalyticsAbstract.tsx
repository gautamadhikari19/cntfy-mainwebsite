"use client";

import React from "react";

export default function AnalyticsAbstract({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative w-full rounded-xl border border-white/10 bg-[#0D1118] p-6 md:p-8 transition-colors duration-300 hover:border-[#F5B82E]/30 ${className}`}
    >
      {/* Editorial Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#F5B82E]">
          Data Infrastructure
        </span>
        <span className="text-xs font-mono text-[#9299A5]">
          360° Attribution
        </span>
      </div>

      {/* Verified Capabilities Readout (No fake skeleton bars) */}
      <dl className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-lg border border-white/10 bg-[#111720] p-4">
          <dt className="text-[11px] font-mono uppercase tracking-wider text-[#9299A5]">
            Record Database
          </dt>
          <dd className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-[#F5F5F5] tabular-nums">
            4M+
          </dd>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#111720] p-4">
          <dt className="text-[11px] font-mono uppercase tracking-wider text-[#9299A5]">
            Creator Network
          </dt>
          <dd className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-[#F5B82E] tabular-nums">
            10,000+
          </dd>
        </div>
      </dl>

      {/* Growth Curve Visualization */}
      <div className="rounded-lg border border-white/10 bg-[#111720] p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-[#F5F5F5]">
            Performance Trajectory
          </span>
          <span className="text-[11px] font-mono text-[#F5B82E]">
            ROI Focus
          </span>
        </div>
        <div className="h-28 w-full relative flex items-end" aria-hidden="true">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,82 Q50,68 100,72 T200,36 T300,14 L300,100 L0,100 Z"
              fill="url(#goldGradient)"
            />
            <path
              d="M0,82 Q50,68 100,72 T200,36 T300,14"
              fill="none"
              stroke="#F5B82E"
              strokeWidth="2"
            />
            <circle cx="100" cy="72" r="3" fill="#F5B82E" />
            <circle cx="200" cy="36" r="3" fill="#F5B82E" />
            <circle cx="300" cy="14" r="3.5" fill="#F5B82E" />
          </svg>
        </div>
      </div>
    </div>
  );
}
