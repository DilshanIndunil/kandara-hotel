import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BedDouble, Maximize2, Users } from "lucide-react";
import { BRAND } from "@/data/brand";
import { getRoomBySlug, ROOMS } from "@/data/rooms";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";
import { RoomCard } from "@/components/RoomCard";

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: `${room.name} — Rooms`,
    description: `${room.shortDescription} ${room.specsLine}. ${room.priceLabel} at ${BRAND.name}, ${BRAND.city}.`,
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const relatedRooms = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <div className="bg-[var(--linen)]">
      {/* 1. BACK LINK + ROOM HEADER + ASYMMETRIC GALLERY */}
      <section className="pt-10 sm:pt-14 pb-16">
        <div className="container-kandara">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--olive)] hover:text-[var(--olive-mid)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            <span>All Rooms</span>
          </Link>

          <RevealText
            immediate
            className="mt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-[680px]">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--olive-mid)]">
                {room.specsLine}
              </p>
              <h1 className="mt-3 type-h1">{room.name}</h1>
              <p className="mt-4 type-lead">{room.shortDescription}</p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3.5 shrink-0">
              <h4
                className="text-[24px] font-normal text-[var(--ink)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {room.priceLabel}
              </h4>
              <a href="#request-room" className="btn-pill btn-pill--primary">
                Check Availability
              </a>
            </div>
          </RevealText>

          {/* Asymmetric 3-Photo Bento Gallery (pixel-flush top & bottom edges, zero overflow) */}
          <RevealMedia immediate delay={80} className="mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:h-[500px]">
              <div className="relative lg:col-span-8 min-h-0 overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[16/11] lg:aspect-auto lg:h-full group">
                <img
                  src={room.gallery[0]}
                  alt={`${room.name} primary view`}
                  className="photo-zoom absolute inset-0"
                  fetchPriority="high"
                />
              </div>
              <div className="lg:col-span-4 min-h-0 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-5 lg:h-full">
                <div className="relative min-h-0 overflow-hidden rounded-[20px] bg-[var(--sand)] aspect-[4/3] lg:aspect-auto lg:h-full group">
                  <img
                    src={room.gallery[1]}
                    alt={`${room.name} interior detail`}
                    className="photo-zoom absolute inset-0"
                    loading="lazy"
                  />
                </div>
                <div className="relative min-h-0 overflow-hidden rounded-[20px] bg-[var(--sand)] aspect-[4/3] lg:aspect-auto lg:h-full group">
                  <img
                    src={room.gallery[2]}
                    alt={`${room.name} botanical ambiance`}
                    className="photo-zoom absolute inset-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. ROOM STORY, IN THE ROOM BULLETS & STICKY SUMMARY CARD */}
      <section className="py-12 md:py-20 bg-[var(--white)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealText className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <p
                  className="text-[22px] sm:text-[26px] leading-[1.38] text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {room.leadIntro}
                </p>
                <p className="type-lead">{room.fullDescription}</p>
              </div>

              <div className="pt-8 border-t border-[var(--line)]">
                <h3 className="type-h3">In the room</h3>
                <ul className="mt-5 space-y-3 text-[15px] text-[var(--muted)]">
                  {room.amenities.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--amber)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-[var(--line)]">
                <h3 className="type-h3">Good to know</h3>
                <p className="mt-4 type-body text-[15px]">
                  Standard check-in is from 3:00 PM and check-out is by 11:00 AM. Early
                  check-in and late check-out can be requested in advance and are subject to
                  availability. Daily highland breakfast is included with all direct bookings.
                </p>
              </div>
            </RevealText>

            {/* Sticky Summary Card */}
            <RevealMedia className="lg:col-span-5 lg:sticky lg:top-[108px]">
              <div className="rounded-[22px] bg-[var(--linen)] border border-[var(--line)] p-7 sm:p-8">
                <Eyebrow>YOUR STAY</Eyebrow>
                <h3 className="mt-3 type-h3">{room.priceLabel}</h3>

                <div className="mt-6 space-y-3.5 py-5 border-y border-[var(--line)] text-[14px] text-[var(--ink)]">
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-[var(--olive-mid)]" strokeWidth={1.7} />
                    <span>{room.guests}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BedDouble className="h-4 w-4 text-[var(--olive-mid)]" strokeWidth={1.7} />
                    <span>{room.bed}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Maximize2 className="h-4 w-4 text-[var(--olive-mid)]" strokeWidth={1.7} />
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <a href="#request-room" className="btn-pill btn-pill--primary w-full">
                    Request Availability
                  </a>
                </div>
              </div>
            </RevealMedia>
          </div>
        </div>
      </section>

      {/* 3. PRE-SELECTED ROOM BOOKING FORM */}
      <section className="py-16 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <RevealMedia>
            <BookingEnquiryCard
              id="request-room"
              eyebrow="BOOKING FORM"
              title="Request this room"
              subtitle="Share your dates and our reservations team will confirm availability and next steps."
              submitLabel="Request Availability"
              defaultRoom={room.name}
            />
          </RevealMedia>
        </div>
      </section>

      {/* 4. KEEP EXPLORING */}
      <section className="py-16 md:py-24 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="KEEP EXPLORING"
            title="You might also like"
            subtitle="Discover more spaces designed for restful, unhurried stays."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedRooms.map((item, idx) => (
              <RevealMedia key={item.slug} delay={idx * 90} className="h-full">
                <RoomCard room={item} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
