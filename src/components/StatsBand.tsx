import React from "react";
import { STATS } from "@/data/brand";
import { CountUpNumber, RevealText } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function StatsBand({
  eyebrow = "AT A GLANCE",
  title = "A little more about your stay",
  subtitle = "A few details that make KANDARA feel like a place to return to.",
  useShortLabels = false,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  useShortLabels?: boolean;
}) {
  return (
    <section className="bg-[var(--sage-soft)] py-20 md:py-24">
      <div className="container-kandara">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 pt-10 border-t border-[var(--olive)]/12">
          {STATS.map((stat, idx) => (
            <RevealText key={stat.label} y={30} delay={idx * 80}>
              <div>
                <div className="type-stat">
                  <CountUpNumber
                    target={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-2.5 text-[14px] text-[var(--muted)]">
                  {useShortLabels ? stat.shortLabel : stat.label}
                </p>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
