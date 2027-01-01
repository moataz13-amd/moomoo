import React from "react";

interface CrosshairProps {
  color?: "red" | "muted" | "light";
  className?: string;
}

export function Crosshair({ color = "red", className = "" }: CrosshairProps) {
  const stroke =
    color === "red"
      ? "#FF1A1A"
      : color === "light"
      ? "#F4F4F4"
      : "#888888";

  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M5.5 0V11M0 5.5H11" stroke={stroke} strokeWidth="1" />
    </svg>
  );
}
