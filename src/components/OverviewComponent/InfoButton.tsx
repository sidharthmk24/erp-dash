"use client";
import React from "react";
import { Info } from "lucide-react";

interface InfoButtonProps {
  tooltip: string;
  style1?: string;
  style2?: string;
}

export default function InfoButton({
  tooltip,
  style1 = "bottom-full mb-2",
  style2 = "top-full -mt-[5px]",
}: InfoButtonProps) {
  return (
    <div className="group/info relative inline-flex">
      <button
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#a3a3a3] hover:text-gray-700 hover:bg-gray-100 transition"
        aria-label="Info"
        type="button"
      >
        <Info size={14} />
      </button>

      {/* Tooltip */}
      <div
        className={`pointer-events-none absolute ${style1} left-1/2 z-30 -translate-x-1/2 scale-95 whitespace-nowrap rounded-md bg-[#1f1f1f] px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all duration-150 group-hover/info:opacity-100 group-hover/info:scale-100`}
        role="tooltip"
      >
        {tooltip}
        {/* Tooltip arrow */}
        <div
          className={`absolute left-1/2 ${style2} h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1f1f1f]`}
        />
      </div>
    </div>
  );
}