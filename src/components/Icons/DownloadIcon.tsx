"use client";
import React from "react";

export type DownloadIconProps = {
  color?: string; // stroke color
  width?: number | string;
  height?: number | string;
  className?: string;
  strokeWidth?: number;
};

export default function DownloadIcon({
  color = "currentColor",
  width = 18,
  height = 20,
  className,
  strokeWidth = 1.5,
}: DownloadIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1 13.0774L1 16.7656C1 17.3245 1.21071 17.8605 1.58579 18.2558C1.96086 18.651 2.46957 18.873 3 18.873H15C15.5304 18.873 16.0391 18.651 16.4142 18.2558C16.7893 17.8605 17 17.3245 17 16.7656V13.0774M9.00112 0.873047V12.8155M9.00112 12.8155L13.5725 8.25234M9.00112 12.8155L4.42969 8.25234"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
