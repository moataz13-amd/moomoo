import React from "react";

interface MooMooLogoProps {
  inverted?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export function MooMooLogo({
  inverted = false,
  showWordmark = true,
  className = "",
}: MooMooLogoProps) {
  const fillPrimary = inverted ? "#F4F4F4" : "#121212";

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <svg
        width="26"
        height="22"
        viewBox="0 0 26 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left brutalist angular pillar */}
        <path d="M0 22V2L6.5 0L11 10.5L7 14L5 9.5V22H0Z" fill={fillPrimary} />
        {/* Signature electric red diagonal slash */}
        <path d="M10.5 22L16.5 0H20.5L14.5 22H10.5Z" fill="#FF1A1A" />
        {/* Right brutalist angular pillar */}
        <path d="M19.5 22V10.5L26 2V22H21V13.5L19.5 16.5V22Z" fill={fillPrimary} />
      </svg>

      {showWordmark && (
        <span
          style={{ fontFamily: 'var(--font-anton), "Impact", sans-serif' }}
          className={`text-[22px] tracking-[-0.03em] leading-none uppercase ${
            inverted ? "text-[#F4F4F4]" : "text-[#121212]"
          }`}
        >
          MOOMOO
          <sup className="text-[10px] font-sans font-bold ml-0.5 align-super">
            ®
          </sup>
        </span>
      )}
    </span>
  );
}
