import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BedDouble, Coffee, HeartHandshake, Sparkles } from "lucide-react";
import {
  BRAND,
  GUEST_STORIES,
  IN_ROOM_COMFORTS,
  SIGNATURE_EXPERIENCES,
} from "@/data/brand";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { GuestStoriesGrid } from "@/components/GuestStoriesGrid";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "The Stay",
  description:
    "Feel at ease from the moment you arrive. Explore KANDARA’s highland wellness bathhouse, garden courtyard, seasonal breakfast, and in-room comforts in Ella.",
};

const AT_A_GLANCE_ITEMS = [
  { label: "Personal welcome and guest support", icon: HeartHandshake },
  { label: "Comfort-led rooms and suites", icon: BedDouble },
  { label: "Spaces to relax, work and reconnect", icon: Sparkles },
  { label: "Breakfast and in-room dining options", icon: Coffee },
] as const;

export default function AccommodationPage() {
  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO */}
      <section className="pt-14 sm:pt-20 pb-16 md:pb-20">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="THE STAY"
            title="Feel at ease, from the moment you arrive"
            subtitle={`At ${BRAND.name}, comfort is found in the details. Discover spaces and services designed to make every part of your stay feel effortless.`}
            as="h1"
            immediate
          />

          <RevealText immediate delay={80} className="mt-8 text-center">
            <Link href="/rooms" className="btn-pill btn-pill--primary">
              Explore Our Rooms
            </Link>
          </RevealText>

          <RevealMedia immediate delay={150} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src="/images/stay-hero.jpg"
                alt="Slatted timber living botanical gallery wall at KANDARA"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. AT A GLANCE HIGHLIGHTS */}
      <section className="py-16 md:py-24 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="AT A GLANCE"
            title="The details make the difference"
            subtitle="A thoughtful stay is built from the little things: a warm welcome, a restful room and the freedom to enjoy each day your way."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AT_A_GLANCE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealMedia key={item.label} delay={idx * 70}>
                  <div className="h-full rounded-[20px] bg-[var(--linen)] border border-[var(--line)] p-6 flex flex-col gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sage-soft)] text-[var(--olive)]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h5 className="type-h5 !text-[16px] !text-[var(--ink)]">{item.label}</h5>
                  </div>
                </RevealMedia>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FOUR NUMBERED STAY PILLARS (01..04 Alternating Editorial Splits) */}
      <section className="py-16 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara space-y-20 md:space-y-28">
          {SIGNATURE_EXPERIENCES.map((pillar, idx) => {
            const isEven = idx % 2 === 1;
            const anchorId =
              idx === 0 ? "wellness" : idx === 1 ? "garden" : idx === 2 ? "breakfast" : "design";
            return (
              <div
                key={pillar.number}
                id={anchorId}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <RevealMedia
                  className={`lg:col-span-6 ${isEven ? "lg:order-2" : ""}`}
                >
                  <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[4/3.4] group">
                    <img
                      src={pillar.image}
                      alt={pillar.stayTitle}
                      className="photo-zoom"
                      loading="lazy"
                    />
                  </div>
                </RevealMedia>

                <RevealText
                  className={`lg:col-span-6 max-w-[540px] ${isEven ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sage-soft)] text-[18px] text-[var(--olive)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {pillar.number}
                    </span>
                    <Eyebrow>{pillar.eyebrow}</Eyebrow>
                  </div>

                  <h2 className="mt-5 type-h2">{pillar.stayTitle}</h2>
                  <p className="mt-4 type-lead">{pillar.stayDescription}</p>
                </RevealText>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. IN-ROOM COMFORTS (4 White Surface Cards) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="IN-ROOM COMFORTS"
            title="Small comforts, thoughtfully arranged"
            subtitle="The little services that make your stay easier, from a late-evening bite to local recommendations."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {IN_ROOM_COMFORTS.map((item, idx) => (
              <RevealMedia key={item.title} delay={(idx % 2) * 90}>
                <div className="surface-card h-full p-7 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <h4 className="type-h4 !text-[var(--ink)]">{item.title}</h4>
                    <p className="mt-3 type-body text-[15px]">{item.description}</p>
                  </div>
                  <Link
                    href="/contact-us#booking"
                    className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--amber)]" aria-hidden="true" />
                    <span>{item.ctaLabel}</span>
                  </Link>
                </div>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GUEST FEEDBACK */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="GUEST FEEDBACK"
            title="Comfort is personal"
            subtitle="We pay attention to what matters to you, so your stay feels easy from check-in to departure."
          />

          <div className="mt-12 md:mt-14">
            <GuestStoriesGrid stories={GUEST_STORIES} />
          </div>

          <div className="mt-12 text-center">
            <Link href="/rooms" className="btn-pill btn-pill--outline">
              Explore Our Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CLOSING BANNER */}
      <CtaBanner
        eyebrow="YOUR STAY"
        title="Make space for a better stay"
        subtitle={`Discover a thoughtful blend of comfort, character and warm hospitality at ${BRAND.name}.`}
        ctaLabel="Find Your Stay"
        ctaHref="/rooms"
      />
    </div>
  );
}
