import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND, ROOM_PAGE_REVIEWS } from "@/data/brand";
import { ROOMS } from "@/data/rooms";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { RoomCard } from "@/components/RoomCard";
import { GuestStoriesGrid } from "@/components/GuestStoriesGrid";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore KANDARA’s 6 signature room and suite categories in Ella, Sri Lanka — from intimate queen retreats to the 48 m² Family Residence.",
};

export default function RoomsPage() {
  const spotlightRoom = ROOMS.find((r) => r.spotlight) ?? ROOMS[4];

  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO HEADER */}
      <section className="pt-14 sm:pt-20 pb-16 md:pb-20">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="ROOMS & SUITES"
            title="Find your place to pause"
            subtitle={`Every ${BRAND.name} room is designed around the essentials of a good stay: restful comfort, thoughtful details and space to feel at ease.`}
            as="h1"
            immediate
          />

          <RevealText immediate delay={80} className="mt-8 text-center">
            <a href="#room-list" className="btn-pill btn-pill--primary">
              Find Your Room
            </a>
          </RevealText>

          <RevealMedia immediate delay={150} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src="/images/room-solace.jpg"
                alt="Moss-toned organic linen suite at KANDARA Ella"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. ALL 6 ROOMS GRID */}
      <section id="room-list" className="py-16 md:py-24 bg-[var(--linen)] scroll-mt-24">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="ROOM LISTING"
            title="Spaces made for your kind of stay"
            subtitle="Explore our collection and choose the room that feels right for your trip."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((room, idx) => (
              <RevealMedia key={room.slug} delay={(idx % 3) * 80} className="h-full">
                <RoomCard room={room} />
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GUEST FAVOURITE SUITE SPOTLIGHT */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealMedia className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[4/3.6] group">
                <img
                  src={spotlightRoom.image}
                  alt={spotlightRoom.name}
                  className="photo-zoom"
                  loading="lazy"
                />
              </div>
            </RevealMedia>

            <RevealText className="lg:col-span-6">
              <Eyebrow>A GUEST FAVOURITE</Eyebrow>
              <h2 className="mt-4 type-h2">Meet {spotlightRoom.name}</h2>
              <p className="mt-4 type-lead">
                A little more space, a little more privacy and all the thoughtful comforts
                that make a stay feel special. Settle into the lounge, take your time getting
                ready and enjoy a suite designed for longer moments.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "GUESTS", value: spotlightRoom.guests },
                  { label: "BED", value: spotlightRoom.bed },
                  { label: "SIZE", value: spotlightRoom.size },
                  { label: "FROM", value: `$${spotlightRoom.price} / night` },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-[16px] bg-[var(--linen)] border border-[var(--line)] p-4"
                  >
                    <h6 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--olive-mid)]">
                      {spec.label}
                    </h6>
                    <h5 className="mt-1.5 text-[16px] font-medium text-[var(--ink)]">
                      {spec.value}
                    </h5>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href={`/rooms/${spotlightRoom.slug}`}
                  className="btn-pill btn-pill--primary"
                >
                  Book {spotlightRoom.name}
                </Link>
              </div>
            </RevealText>
          </div>
        </div>
      </section>

      {/* 4. GUEST REVIEWS */}
      <section className="py-20 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="GUEST REVIEWS"
            title="A stay remembered"
            subtitle="Thoughtful spaces are only part of the experience. The warm welcome and small gestures are what bring guests back."
          />

          <div className="mt-12 md:mt-14">
            <GuestStoriesGrid stories={ROOM_PAGE_REVIEWS} columns={2} />
          </div>
        </div>
      </section>

      {/* 5. ROOM DETAILS GALLERY */}
      <section className="py-16 md:py-24 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="ROOM GALLERY"
            title="A closer look at the details"
            subtitle={`Explore the textures, light and thoughtful touches that make each ${BRAND.name} room feel welcoming.`}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: "/images/hero-room-left.jpg", alt: "Slatted teak wall and pendant lights" },
              { src: "/images/hero-linen.jpg", alt: "Natural organic washed linen bedding" },
              { src: "/images/hero-shower.jpg", alt: "Travertine shower and trailing greens" },
            ].map((photo, idx) => (
              <RevealMedia key={photo.src} delay={idx * 90}>
                <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--sand)] group">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="photo-zoom"
                    loading="lazy"
                  />
                </div>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPLIT BOOKING FORM */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <RevealMedia>
            <BookingEnquiryCard
              id="rooms-booking"
              eyebrow="BOOKING FORM"
              title="Make your stay yours"
              subtitle="Tell us a little about your visit and our team will help you find the right room."
              submitLabel="Request Availability"
            />
          </RevealMedia>
        </div>
      </section>
    </div>
  );
}
