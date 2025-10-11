import React from "react";

export default function EditIcon1({
  width = 21,
  height = 18,
  color = "#202020",
  className = "",
}: {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 21 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.0576 16.6095L11.7999 15.7776C12.7107 14.7569 14.3447 14.8896 15.0789 16.0439C15.7628 17.1192 17.2485 17.323 18.1968 16.4717L19.5422 15.2636M1.5 16.8366L5.86598 15.9569C6.09776 15.9102 6.31058 15.796 6.47772 15.6288L16.2514 5.84977C16.72 5.38092 16.7197 4.62093 16.2507 4.15247L14.1803 2.08439C13.7115 1.61612 12.9519 1.61644 12.4835 2.0851L2.70876 11.8652C2.54195 12.0321 2.42805 12.2444 2.3813 12.4757L1.5 16.8366Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
