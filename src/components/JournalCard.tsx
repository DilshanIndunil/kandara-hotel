import React from "react";
import Link from "next/link";
import type { JournalArticle } from "@/data/journal";

export function JournalCard({ article }: { article: JournalArticle }) {
  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group flex flex-col gap-5"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[var(--sand)]">
        <img
          src={article.image}
          alt={article.title}
          className="photo-zoom"
          loading="lazy"
        />
        <span className="glass-badge absolute top-3.5 left-3.5 px-3.5 py-1.5 text-[12px] font-medium text-[var(--olive)]">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between px-1">
        <div>
          <p className="text-[13px] text-[var(--olive-mid)]">{article.date}</p>
          <h4 className="mt-2 type-h4 !text-[var(--olive)] group-hover:!text-[var(--olive-dark)] transition-colors">
            {article.title}
          </h4>
          <p className="mt-2.5 type-body">{article.excerpt}</p>
        </div>

        <div className="mt-4 inline-flex items-center gap-2.5 pt-1 text-[14px] font-medium text-[var(--olive)]">
          <span
            className="inline-block h-2 w-2 rounded-full bg-[var(--amber)] transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="group-hover:text-[var(--olive-mid)] transition-colors">
            Read the Story
          </span>
        </div>
      </div>
    </Link>
  );
}
