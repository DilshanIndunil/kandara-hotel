import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Activity, Car, CircleParking, Sofa, Users, Waves } from "lucide-react";
import { BRAND, SERVICES_LIST } from "@/data/brand";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JournalCard } from "@/components/JournalCard";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wellness & plunge pool, timber library lounge, movement pavilion, private Ella transfers, parking, FAQs, and travel journal notes at KANDARA.",
};

function ServiceIcon({ kind }: { kind: string }) {
  const cls = "h-5 w-5 text-[var(--olive)]";
  switch (kind) {
    case "waves":
      return <Waves className={cls} strokeWidth={1.6} />;
    case "sofa":
      return <Sofa className={cls} strokeWidth={1.6} />;
    case "activity":
      return <Activity className={cls} strokeWidth={1.6} />;
    case "car":
      return <Car className={cls} strokeWidth={1.6} />;
    case "parking":
      return <CircleParking className={cls} strokeWidth={1.6} />;
    default:
      return <Users className={cls} strokeWidth={1.6} />;
  }
}

export default function OurServicesPage() {
  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO */}
      <section className="pt-14 sm:pt-20 pb-16">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR SERVICES"
            title="Everything you need, thoughtfully arranged"
            subtitle={`Whether you are here to unwind, explore or stay productive, ${BRAND.name} brings the comforts and services together to make your visit feel effortless.`}
            as="h1"
            immediate
          />

          <RevealText immediate delay={80} className="mt-8 text-center">
            <a href="#plan" className="btn-pill btn-pill--primary">
              Plan Your Stay
            </a>
          </RevealText>
        </div>
      </section>

      {/* 2. A GLIMPSE OF KANDARA (Photo Bento Strip) */}
      <section className="py-12 md:py-16 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow={`A GLIMPSE OF ${BRAND.name}`}
            title={`A glimpse of the ${BRAND.name} experience`}
            subtitle="Take a look around and discover the spaces, details and welcoming atmosphere waiting for you."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: "/images/service-wellness.jpg", alt: "Heated ridge plunge pool surrounded by ferns" },
              { src: "/images/service-lounge.jpg", alt: "Timber-slatted botanical library lounge" },
              { src: "/images/service-fitness.jpg", alt: "Open-air highland yoga and movement pavilion" },
            ].map((item, idx) => (
              <RevealMedia key={item.src} delay={idx * 90}>
                <div className="aspect-[4/3] overflow-hidden rounded-[22px] bg-[var(--sand)] group">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="photo-zoom"
                    loading="lazy"
                  />
                </div>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE OFFER (6 Service Cards matching Journova step 76) */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="WHAT WE OFFER"
            title="Small details. Better days."
            subtitle="From a refreshing swim to help planning your day, our services are here to make your stay more comfortable."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((service, idx) => (
              <RevealMedia key={service.title} delay={(idx % 3) * 80}>
                <article className="surface-card group h-full flex flex-col overflow-hidden p-3">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[var(--sand)]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="photo-zoom"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--linen)] shadow-sm">
                      <ServiceIcon kind={service.icon} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
                    <div>
                      <h4 className="type-h4 !text-[var(--ink)]">{service.title}</h4>
                      <p className="mt-2.5 type-body">{service.description}</p>
                    </div>
                    <div className="mt-5 pt-1">
                      <Link
                        href="/contact-us#booking"
                        className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
                      >
                        <span
                          className="h-2 w-2 rounded-full bg-[var(--amber)]"
                          aria-hidden="true"
                        />
                        <span>Ask Our Team</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PLAN YOUR STAY BOOKING FORM (with Services selector) */}
      <section className="py-12 md:py-20 bg-[var(--linen)]">
        <div className="container-kandara">
          <RevealMedia>
            <BookingEnquiryCard
              id="plan"
              eyebrow={`PLAN YOUR ${BRAND.name} STAY`}
              title="Share your dates and preferences"
              subtitle="Our team will help you with room options and any services you would like to arrange."
              submitLabel="Send Booking Enquiry"
              showServices
            />
          </RevealMedia>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS (Pale Sage #e7eadd Band matching Journova step 239) */}
      <section id="faqs" className="scroll-mt-24 py-20 md:py-28 bg-[var(--sage-soft)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealText className="lg:col-span-5">
              <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
              <h2 className="mt-4 type-h2">A few helpful answers</h2>
              <p className="mt-4 type-lead">
                If you need anything else, our team is always happy to help.
              </p>
              <div className="mt-7">
                <Link href="/contact-us" className="btn-pill btn-pill--outline">
                  Contact Our Team
                </Link>
              </div>
            </RevealText>

            <RevealMedia className="lg:col-span-7">
              <FaqAccordion />
            </RevealMedia>
          </div>
        </div>
      </section>

      {/* 6. JOURNAL (3-Story Editorial Grid) */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="JOURNAL"
            title="Notes for thoughtful travellers"
            subtitle="Ideas, local discoveries and simple inspiration to help you make more of your next escape."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <RevealMedia key={article.slug} delay={idx * 90}>
                <JournalCard article={article} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
