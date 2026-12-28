import React from "react";

interface BrandedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: "lazy" | "eager";
}

export function BrandedImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  containerClassName = "relative overflow-hidden",
  loading = "lazy",
}: BrandedImageProps) {
  return (
    <div className={containerClassName}>
      <img src={src} alt={alt} loading={loading} className={className} />
      {/* Company Logo Corner Stamp */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-2 rounded-lg bg-[#171B20]/80 px-2.5 py-1.5 backdrop-blur-md border border-white/15 shadow-md"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path d="M16 10H54V48H34V39H45V19H25V31H16V10Z" fill="#E4C85D" />
          <path d="M6 54L38 25L40 27L22 54H6Z" fill="#90959D" />
          <path d="M24 54L39 29L41 30L31 54H24Z" fill="#C4C8CE" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-[9px] font-bold text-white tracking-tight">
            معالم المدن
          </span>
          <span className="text-[8px] font-semibold text-[#E4C85D] tracking-wider uppercase">
            MAM Logistics
          </span>
        </div>
      </div>
    </div>
  );
}
