import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getJournalBySlug, JOURNAL_ARTICLES } from "@/data/journal";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) return { title: "Story Not Found" };
  return {
    title: `${article.title} — Journal`,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) notFound();

  const currentIdx = JOURNAL_ARTICLES.findIndex((a) => a.slug === article.slug);
  const nextArticle = JOURNAL_ARTICLES[(currentIdx + 1) % JOURNAL_ARTICLES.length];

  return (
    <article className="bg-[var(--linen)] pt-12 sm:pt-16 pb-20 md:pb-28">
      <div className="container-kandara">
        <div className="mx-auto max-w-[820px]">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            <span>Back to Journal</span>
          </Link>

          <RevealText immediate className="mt-7">
            <div className="flex flex-wrap items-center gap-3 text-[13px] text-[var(--muted)]">
              <span className="inline-flex items-center rounded-full bg-[var(--sage-soft)] px-3.5 py-1 text-[12px] font-medium text-[var(--olive)]">
                {article.category}
              </span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-5 type-h1">{article.title}</h1>
            <p className="mt-4 type-lead">{article.excerpt}</p>
          </RevealText>

          <RevealMedia immediate delay={150} className="mt-10">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/10]">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>

          <RevealText className="mt-12 space-y-8 text-[16px] leading-[1.78] text-[var(--muted)]">
            <p className="text-[17px] text-[var(--ink)]/90 leading-[1.75]">
              {article.intro}
            </p>

            {article.sections.map((section) => (
              <div key={section.heading} className="space-y-3 pt-2">
                <h2 className="type-h3 !text-[28px] sm:!text-[32px]">{section.heading}</h2>
                <p>{section.body}</p>
              </div>
            ))}

            <div className="rounded-[22px] bg-[var(--white)] border border-[var(--line)] p-7 sm:p-8 space-y-4">
              <h3 className="type-h4 !text-[var(--olive)]">{article.ideasHeading}</h3>
              <ul className="space-y-3 text-[15px]">
                {article.ideas.map((idea) => (
                  <li key={idea} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--amber)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[17px] text-[var(--ink)]/90 leading-[1.75] pt-2">
              {article.closing}
            </p>
          </RevealText>

          {/* Next Story Bar */}
          <div className="mt-14 pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              href="/journal"
              className="text-[14px] text-[var(--muted)] hover:text-[var(--olive)] transition-colors"
            >
              View all stories
            </Link>
            <Link
              href={`/journal/${nextArticle.slug}`}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
            >
              <span>Next: {nextArticle.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
