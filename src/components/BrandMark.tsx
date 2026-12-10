import React from "react";

export function BrandArchMark({
  size = 28,
  light = false,
  className = "",
}: {
  size?: number;
  light?: boolean;
  className?: string;
}) {
  const strokeColor = light ? "#f4f2ea" : "#4f5b33";
  const leftLeaf = light ? "#a3b184" : "#7c8a5c";
  const rightLeaf = "#ee9f4e";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.5 31.5V16.5C6.5 10.149 11.649 5 18 5C24.351 5 29.5 10.149 29.5 16.5V31.5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 29.5C13.8 26.2 12.7 21.1 15 16.8C17.4 18.9 19 22.8 18 29.5Z"
        fill={leftLeaf}
      />
      <path
        d="M18 29.5C22.4 26.3 23.8 20.6 21.2 15.4C18.2 17.9 16.8 23 18 29.5Z"
        fill={rightLeaf}
      />
    </svg>
  );
}

export function BrandWordmark({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandArchMark size={26} light={light} />
      <span
        className={`text-[20px] sm:text-[22px] font-normal tracking-[0.22em] leading-none uppercase ${
          light ? "text-[var(--sand)]" : "text-[var(--olive)]"
        }`}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        KANDARA
      </span>
    </span>
  );
}
