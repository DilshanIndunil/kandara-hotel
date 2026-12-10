import type { Metadata } from "next";
import React from "react";
import { MapPin } from "lucide-react";
import { BRAND } from "@/data/brand";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { ContactInfoCards, ContactMessageForm } from "@/components/ContactForm";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";
import { StatsBand } from "@/components/StatsBand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a question, need help with a booking or want to plan a highland stay in Ella? Reach KANDARA’s reservations and front desk team directly.",
};

export default function ContactUsPage() {
  return (
    <div className="bg-[var(--linen)]">
      {/* 1. HERO + GOLDEN VISTA */}
      <section className="pt-14 sm:pt-20 pb-16 md:pb-20">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="CONTACT"
            title="Let’s make your stay happen"
            subtitle="Have a question, need help with a booking or want to plan something special? Send us a note. Our team would love to help."
            as="h1"
            immediate
          />

          <RevealMedia immediate delay={150} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src="/images/contact-vista.jpg"
                alt="Golden morning mist across the Ella highland valley"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 2. CONTACT INFORMATION + SEND US A MESSAGE */}
      <section className="py-16 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealText className="lg:col-span-5">
              <Eyebrow>CONTACT INFORMATION</Eyebrow>
              <h2 className="mt-4 type-h2">We’re here when you need us</h2>
              <p className="mt-4 type-lead">
                For reservations, general questions or special requests, reach out using the
                details below.
              </p>

              <div className="mt-8">
                <ContactInfoCards />
              </div>
            </RevealText>

            <RevealMedia className="lg:col-span-7">
              <div className="mb-6">
                <Eyebrow>SEND US A MESSAGE</Eyebrow>
                <h4 className="mt-3 type-h4 !text-[var(--ink)]">
                  Fill in the form and a member of our team will get back to you as soon as
                  possible.
                </h4>
              </div>
              <ContactMessageForm />
            </RevealMedia>
          </div>
        </div>
      </section>

      {/* 3. OUR LOCATION (Ella Ridge Map & Directions Card) */}
      <section className="py-16 md:py-24 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="OUR LOCATION"
            title={`Find your way to ${BRAND.name}`}
            subtitle="We are easy to reach from Ella Railway Station and happy to help you plan your arrival. Use the map below for directions and contact us if you need transfer assistance."
          />

          <RevealMedia className="mt-12">
            <div className="overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--linen)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <Eyebrow>{BRAND.name} ELLA</Eyebrow>
                  <h4 className="mt-4 type-h4 !text-[var(--ink)]">{BRAND.address}</h4>
                  <p className="mt-4 type-body">
                    Eight minutes above Ella village along a peaceful tea-lined ridge road,
                    with scenic access to Little Adam’s Peak, Nine Arch Bridge and Demodara
                    Station.
                  </p>
                </div>

                <div>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill btn-pill--primary"
                  >
                    <MapPin className="h-4 w-4" strokeWidth={1.7} />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 h-[300px] sm:h-[400px] lg:h-auto min-h-[340px] bg-[var(--sage-soft)]">
                <iframe
                  title="KANDARA Ella Sri Lanka location map"
                  src="https://maps.google.com/maps?q=Ella,%20Sri%20Lanka&z=13&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </RevealMedia>
        </div>
      </section>

      {/* 4. BOOKING ENQUIRY SPLIT CARD */}
      <section className="py-20 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <RevealMedia>
            <BookingEnquiryCard
              id="booking"
              eyebrow="PLANNING A VISIT?"
              title="Booking Enquiry"
              subtitle="Share your preferred dates, room type and guest details. Our reservations team will follow up with availability and next steps."
              submitLabel="Request a Stay"
            />
          </RevealMedia>
        </div>
      </section>

      {/* 5. AT A GLANCE STATS */}
      <StatsBand
        eyebrow="AT A GLANCE"
        title="A few reasons to stay"
        subtitle="A small sanctuary with a big focus on the details that make travel feel easier."
        useShortLabels
      />

      {/* 6. SEE YOU SOON GALLERY */}
      <section className="py-20 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="GALLERY"
            title="See you soon"
            subtitle={`A glimpse of the spaces and details waiting for you at ${BRAND.name}.`}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: "/images/room-haven.jpg", alt: "Organic linen bed at KANDARA" },
              { src: "/images/exp-breakfast.jpg", alt: "Morning coffee and croissants in bed" },
              { src: "/images/room-terrace.jpg", alt: "Private botanical garden terrace" },
            ].map((photo, idx) => (
              <RevealMedia key={photo.src} delay={idx * 90}>
                <div className="aspect-[4/3] overflow-hidden rounded-[22px] bg-[var(--sand)] group">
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
    </div>
  );
}
