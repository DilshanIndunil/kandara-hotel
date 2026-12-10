import React from "react";
import { RevealText } from "./MotionPrimitives";

export function Eyebrow({
  children,
  light = false,
  centered = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 ${centered ? "justify-center" : ""} ${className}`}
    >
      <span
        className="inline-block h-[6px] w-[6px] rounded-full bg-[var(--amber)] shrink-0"
        aria-hidden="true"
      />
      <h6
        className={`type-eyebrow ${light ? "!text-[var(--amber)]" : ""}`}
      >
        {children}
      </h6>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  as = "h2",
  immediate = false,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  as?: "h1" | "h2";
  immediate?: boolean;
  className?: string;
}) {
  const isCentered = align === "center";
  const HeadingTag = as;

  return (
    <RevealText
      immediate={immediate}
      className={`${isCentered ? "mx-auto max-w-[940px] text-center" : "max-w-[600px]"} ${className}`}
    >
      <Eyebrow light={light} centered={isCentered}>
        {eyebrow}
      </Eyebrow>
      <HeadingTag
        className={`mt-4 ${as === "h1" ? "type-h1" : "type-h2"} ${
          light ? "!text-[var(--sand)]" : ""
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 type-lead ${isCentered ? "mx-auto max-w-[580px]" : ""} ${
            light ? "!text-[var(--sand-glass)]" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </RevealText>
  );
}
