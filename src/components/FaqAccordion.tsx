"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "@/data/brand";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div
            key={item.question}
            className="rounded-[18px] bg-[var(--white)] border border-[var(--line)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-18px_rgba(34,38,27,0.14)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <h5 className="type-h5 !text-[15px] sm:!text-[16px] !font-medium !text-[var(--ink)]">
                {item.question}
              </h5>
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  isOpen
                    ? "bg-[var(--olive)] text-[var(--white)]"
                    : "bg-[var(--sage-soft)] text-[var(--olive)]"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={1.8} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                )}
              </span>
            </button>

            <div
              id={panelId}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p className="px-6 pb-6 pr-12 text-[14px] leading-[1.65] text-[var(--muted)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
