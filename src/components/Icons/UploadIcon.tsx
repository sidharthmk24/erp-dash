import React from "react";

export default function UploadIcon({ color = "#F43F46", width = 15, height = 16, className = "" }: { color?: string; width?: number; height?: number; className?: string; }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 15 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3.475 8.71081L7.6 4.70039M7.6 4.70039L11.725 8.71081M7.6 4.70039L7.6 14.6004M14.2 1.40039L1 1.40039"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
