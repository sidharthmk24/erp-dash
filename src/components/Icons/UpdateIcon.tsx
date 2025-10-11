import React from "react";

export default function UpdateIcon({
  size = 18,
  color = "#F43F46",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 17 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M7.075 17.0203H3.02499C1.90661 17.0203 0.999993 16.1136 1 14.9952L1.00008 2.8453C1.00009 1.72693 1.90671 0.820312 3.02508 0.820312H12.1378C13.2562 0.820312 14.1628 1.72694 14.1628 2.84531V8.41406M12.9763 16.6729V13.8091M12.9763 13.8091V10.9453M12.9763 13.8091L10.1125 13.8091M12.9763 13.8091L15.8401 13.8091M4.54406 4.87031H10.6191M4.54406 7.90781H10.6191M4.54406 10.9453H7.58156"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
