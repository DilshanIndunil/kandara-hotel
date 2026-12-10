import React from "react";
import { Star } from "lucide-react";
import { RevealMedia } from "./MotionPrimitives";

export interface GuestStoryItem {
  quote: string;
  author: string;
  meta: string;
}

export function GuestStoriesGrid({
  stories,
  columns = 3,
}: {
  stories: readonly GuestStoryItem[];
  columns?: 2 | 3;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 ${
        columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {stories.map((item, idx) => (
        <RevealMedia key={item.author} y={50} delay={50 + idx * 80} className="h-full">
          <article className="h-full rounded-[22px] bg-[var(--olive-mid)] p-7 sm:p-8 flex flex-col justify-between gap-8 text-[var(--sand)]">
            <div>
              {/* 5 Warm Amber Stars (matching Journova step 150) */}
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className="h-4 w-4 fill-[var(--amber)] text-[var(--amber)]"
                  />
                ))}
              </div>
              <h4
                className="mt-6 text-[22px] sm:text-[24px] font-normal leading-[1.35] text-[var(--white)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.quote}
              </h4>
            </div>

            <div className="pt-5 border-t border-white/20">
              <p className="text-[15px] font-medium text-[var(--white)]">{item.author}</p>
              <p className="mt-1 text-[13px] text-[var(--sand)]/80">{item.meta}</p>
            </div>
          </article>
        </RevealMedia>
      ))}
    </div>
  );
}
