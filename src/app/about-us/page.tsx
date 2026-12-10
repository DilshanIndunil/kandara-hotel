import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BedDouble, Coffee, HeartHandshake, Sparkles } from "lucide-react";
import { BRAND, PHILOSOPHY_PILLARS, SERVICES_LIST } from "@/data/brand";
import { TEAM_MEMBERS } from "@/data/team";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { StatsBand } from "@/components/StatsBand";
import { TeamCard } from "@/components/TeamCard";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";
import { JournalCard } from "@/components/JournalCard";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "A place to feel somewhere else, and right at home. Discover KANDARA’s philosophy, botanical architecture, services, and hospitality team in Ella.",
};

const HIGHLIGHTS = [
  { label: "Personal guest assistance", icon: HeartHandshake },
  { label: "Wellness and relaxation spaces", icon: Sparkles },
  { label: "Fresh breakfast and dining options", icon: Coffee },
  { label: "Comfortable rooms and suites", icon: BedDouble },
] as const;

export default function AboutUsPage() {
  const featuredTeam = TEAM_MEMBERS.filter((m) => m.featuredOnAbout).slice(0, 4);
  const featuredServices = SERVICES_LIST.slice(0, 3);

  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO */}
      <section className="pt-14 sm:pt-20 pb-16 md:pb-20">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="ABOUT US"
            title="A place to feel somewhere else, and right at home"
            subtitle={`${BRAND.name} brings together thoughtful design and genuine hospitality to create a stay that feels both refreshing and familiar.`}
            as="h1"
            immediate
          />

          <RevealText immediate delay={80} className="mt-8 text-center">
            <Link href="/contact-us#booking" className="btn-pill btn-pill--primary">
              Book Your Stay
            </Link>
          </RevealText>

          <RevealMedia immediate delay={150} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src="/images/service-parking.jpg"
                alt="Warm timber pavilion and botanical veranda at KANDARA Ella"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. OUR STORY + OUR PHILOSOPHY */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20 border-b border-[var(--line)]">
            <RevealText className="lg:col-span-6 max-w-[540px]">
              <Eyebrow>OUR STORY</Eyebrow>
              <h2 className="mt-4 type-h2">A different kind of welcome</h2>
              <p className="mt-5 type-lead">
                {BRAND.name} began with a simple idea: travel should leave room for feeling
                good. We wanted to create a hillside retreat in Ella where considered spaces,
                attentive hosting and a quiet sense of Sri Lankan botanical character come
                together naturally. Every room, shared veranda and guest interaction reflects
                that belief.
              </p>
            </RevealText>

            <RevealMedia className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[4/3.2] group">
                <img
                  src="/images/about-lobby.jpg"
                  alt="Botanical sanctuary lounge at KANDARA"
                  className="photo-zoom"
                  loading="lazy"
                />
              </div>
            </RevealMedia>
          </div>

          <div className="pt-20">
            <SectionHeader
              eyebrow="OUR PHILOSOPHY"
              title="Hospitality in the details"
              subtitle="We believe the best experiences are rarely complicated. They are built through a warm welcome, a comfortable room, helpful recommendations and the freedom to spend your time as you choose."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PHILOSOPHY_PILLARS.map((item, idx) => (
                <RevealMedia key={item.title} delay={idx * 70}>
                  <div className="h-full rounded-[20px] bg-[var(--linen)] border border-[var(--line)] p-6">
                    <span className="inline-block h-2 w-2 rounded-full bg-[var(--amber)]" />
                    <h5 className="mt-4 type-h5 !text-[var(--ink)]">{item.title}</h5>
                    <p className="mt-2 type-body">{item.description}</p>
                  </div>
                </RevealMedia>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR HIGHLIGHTS (Deep Olive Band) */}
      <section className="py-20 md:py-28 bg-[var(--olive)] text-[var(--sand)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealText className="lg:col-span-5">
              <Eyebrow light>OUR HIGHLIGHTS</Eyebrow>
              <h2 className="mt-4 type-h2 !text-[var(--sand)]">A little more to enjoy</h2>
              <p className="mt-4 type-lead !text-[var(--sand-glass)]">
                From guest support to wellness and dining, discover the experiences that make{" "}
                {BRAND.name} more than a place to sleep.
              </p>
            </RevealText>

            <RevealText delay={120} className="lg:col-span-7">
              <div className="divide-y divide-white/15 border-b border-white/15">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-5 py-6">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12">
                        <Icon className="h-5 w-5 text-[var(--amber)]" strokeWidth={1.6} />
                      </span>
                      <h5 className="text-[17px] font-medium text-[var(--sand)]">
                        {item.label}
                      </h5>
                    </div>
                  );
                })}
              </div>
            </RevealText>
          </div>
        </div>
      </section>

      {/* 4. GALLERY */}
      <section className="py-20 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="GALLERY"
            title="A sense of place"
            subtitle={`Explore the spaces, textures and moments that shape the ${BRAND.name} experience.`}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: "/images/exp-garden.jpg", alt: "Lush botanical garden courtyard" },
              { src: "/images/dining-1.jpg", alt: "Sunlit botanical dining salon" },
              { src: "/images/exp-wellness.jpg", alt: "Sky-lit highland soaking bathhouse" },
            ].map((img, idx) => (
              <RevealMedia key={img.src} delay={idx * 90}>
                <div className="aspect-[4/3.5] overflow-hidden rounded-[22px] bg-[var(--sand)] group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="photo-zoom"
                    loading="lazy"
                  />
                </div>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROOF POINTS */}
      <StatsBand
        eyebrow="PROOF POINTS"
        title="A stay shaped around you"
        subtitle="Every number below reflects a guest who chose to slow down with us."
        useShortLabels
      />

      {/* 6. OUR SERVICES PREVIEW */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR SERVICES"
            title="Comfort, made easy"
            subtitle="Every detail is designed to make your time with us simpler, more comfortable and more memorable."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((svc, idx) => (
              <RevealMedia key={svc.title} delay={idx * 80}>
                <article className="surface-card group h-full flex flex-col overflow-hidden p-3">
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[var(--sand)]">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="photo-zoom"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
                    <div>
                      <h4 className="type-h4 !text-[var(--ink)]">{svc.title}</h4>
                      <p className="mt-2 type-body">{svc.description}</p>
                    </div>
                    <Link
                      href="/our-services"
                      className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-[var(--amber)]" />
                      <span>Ask Our Team</span>
                    </Link>
                  </div>
                </article>
              </RevealMedia>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/our-services" className="btn-pill btn-pill--outline">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 7. OUR TEAM PREVIEW (4 Members + Meet the Team Pill) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR TEAM"
            title="The people behind the welcome"
            subtitle="From the first hello to the final goodbye, our team is here to make you feel looked after. We believe hospitality begins with people who care."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTeam.map((member, idx) => (
              <RevealMedia key={member.name} delay={idx * 80}>
                <TeamCard member={member} />
              </RevealMedia>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/our-team" className="btn-pill btn-pill--primary">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      {/* 8. BOOKING FORM */}
      <section className="py-20 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <RevealMedia>
            <BookingEnquiryCard
              id="about-booking"
              eyebrow={`DISCOVER YOUR ${BRAND.name} STAY`}
              title="Tell us when you are planning to visit"
              subtitle="We will help you find the right room and take care of the details."
              submitLabel="Request Availability"
            />
          </RevealMedia>
        </div>
      </section>

      {/* 9. JOURNAL */}
      <section className="py-20 md:py-24 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="JOURNAL"
            title="A little inspiration for the journey"
            subtitle="Explore travel notes, local recommendations and ideas for making every stay more meaningful."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <RevealMedia key={article.slug} delay={idx * 90}>
                <JournalCard article={article} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL WORD BANNER */}
      <CtaBanner
        eyebrow="FINAL WORD"
        title="We would love to welcome you"
        subtitle={`Find a room, plan a pause and experience the ${BRAND.name} way of staying.`}
        ctaLabel="Book Your Stay"
        ctaHref="/contact-us#booking"
      />
    </div>
  );
}
