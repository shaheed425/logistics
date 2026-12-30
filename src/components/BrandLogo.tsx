import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const titleColor = variant === "dark" ? "text-white" : "text-[#171B20]";
  const subColor = variant === "dark" ? "text-[#90959D]" : "text-[#646B75]";

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none min-w-0" dir="ltr">
      {/* Original Maealim Al-Mudun emblem from company profile */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 sm:h-11 sm:w-11 shrink-0"
      >
        {/* Golden architectural square frame */}
        <path
          d="M16 10H54V48H34V39H45V19H25V31H16V10Z"
          fill="#E4C85D"
        />
        {/* Perspective road / highway wedge */}
        <path
          d="M6 54L38 25L40 27L22 54H6Z"
          fill="#90959D"
        />
        <path
          d="M24 54L39 29L41 30L31 54H24Z"
          fill="#6E747D"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-tight text-left min-w-0">
          <span
            className={`text-[11px] sm:text-[15px] font-bold tracking-tight truncate ${titleColor}`}
          >
            مؤسسة معالم المدن للنقليات
          </span>
          <span
            className={`text-[8.5px] sm:text-xs font-semibold tracking-wide uppercase truncate ${subColor}`}
          >
            Maealim Al-Mudun For Transportation
          </span>
        </div>
      )}
    </div>
  );
}
