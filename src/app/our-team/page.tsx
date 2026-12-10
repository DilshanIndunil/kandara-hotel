import type { Metadata } from "next";
import React from "react";
import { Quote } from "lucide-react";
import { BRAND } from "@/data/brand";
import { FOUNDER_MESSAGE, TEAM_MEMBERS } from "@/data/team";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { TeamCard } from "@/components/TeamCard";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Good hospitality is personal. Meet the hosts, culinary leads, wellness guides, and hospitality team behind KANDARA in Ella, Sri Lanka.",
};

export default function OurTeamPage() {
  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO HEADER + FULL-WIDTH BOTANICAL SANCTUARY PHOTO */}
      <section className="pt-14 sm:pt-20 pb-16 md:pb-20">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR TEAM"
            title={`Meet the people who make ${BRAND.name}`}
            subtitle="Good hospitality is personal. Get to know the people who bring warmth, care and thoughtful service to every stay."
            as="h1"
            immediate
          />

          <RevealMedia immediate delay={150} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src="/images/about-lobby.jpg"
                alt="Botanical timber lounge at KANDARA Ella"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. FOUNDER'S WELCOME MESSAGE (White Band — 2-Col Portrait + Amber Quote) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <RevealMedia className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[4/4.6]">
                <img
                  src={FOUNDER_MESSAGE.image}
                  alt={FOUNDER_MESSAGE.name}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </RevealMedia>

            <RevealText className="lg:col-span-7 max-w-[640px]">
              <Eyebrow>{FOUNDER_MESSAGE.eyebrow}</Eyebrow>

              <div className="mt-6" aria-hidden="true">
                <Quote
                  className="h-9 w-9 fill-[var(--amber)] text-[var(--amber)] rotate-180"
                  strokeWidth={1}
                />
              </div>

              <blockquote
                className="mt-5 text-[24px] sm:text-[28px] lg:text-[30px] font-normal leading-[1.36] text-[var(--ink)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {FOUNDER_MESSAGE.quote}
              </blockquote>

              <div className="mt-8">
                <h4 className="type-h4 !text-[var(--ink)]">{FOUNDER_MESSAGE.name}</h4>
                <p className="mt-1 text-[14px] text-[var(--muted)]">
                  {FOUNDER_MESSAGE.role}
                </p>
              </div>
            </RevealText>
          </div>
        </div>
      </section>

      {/* 3. OUR PEOPLE (4x2 Portrait Grid matching Journova step 189 & 197) */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR PEOPLE"
            title="Here to make your stay special"
            subtitle="Every member of our team plays a part in creating an experience that feels seamless, friendly and personal."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {TEAM_MEMBERS.map((member, idx) => (
              <RevealMedia key={member.name} delay={(idx % 4) * 80}>
                <TeamCard member={member} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING VISIT US BANNER */}
      <CtaBanner
        eyebrow="VISIT US"
        title="A thoughtful stay is waiting"
        subtitle="We look forward to welcoming you and helping you feel at home from the moment you arrive."
        ctaLabel="Book Your Stay"
        ctaHref="/contact-us#booking"
      />
    </div>
  );
}
