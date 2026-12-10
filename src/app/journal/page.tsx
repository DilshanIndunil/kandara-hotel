import type { Metadata } from "next";
import React from "react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { RevealMedia } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { JournalCard } from "@/components/JournalCard";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Slow travel essays, hill-country notes, and thoughtful design inspiration from KANDARA in Ella, Sri Lanka.",
};

export default function JournalIndexPage() {
  return (
    <div className="bg-[var(--linen)]">
      <section className="pt-14 sm:pt-20 pb-20 md:pb-28">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="JOURNAL"
            title="Notes for thoughtful travellers"
            subtitle="Ideas, highland discoveries and quiet inspiration to help you make more of your next escape."
            as="h1"
            immediate
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <RevealMedia key={article.slug} immediate={idx < 3} delay={idx * 90}>
                <JournalCard article={article} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
