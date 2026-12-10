import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Booking terms, check-in policies, cancellation guidance, and guest care standards at ${BRAND.name}, Ella.`,
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[var(--linen)] pt-14 sm:pt-20 pb-20 md:pb-28">
      <div className="container-kandara">
        <SectionHeader
          eyebrow="LEGAL"
          title="Terms & Conditions"
          subtitle="Last updated: October 2026"
          as="h1"
          immediate
        />

        <div className="mx-auto mt-12 max-w-[780px] rounded-[24px] bg-[var(--white)] border border-[var(--line)] p-7 sm:p-12 space-y-8 text-[15px] leading-[1.75] text-[var(--muted)]">
          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">1. Reservations &amp; Confirmation</h2>
            <p>
              All room enquiries submitted through our website receive a personal confirmation
              from the {BRAND.name} reservations desk detailing seasonal rates, inclusions,
              and flexible deposit options.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">2. Check-In &amp; Check-Out</h2>
            <p>
              Standard check-in begins at 3:00 PM and check-out is by 11:00 AM. Early arrival
              and late departure requests are gladly accommodated whenever room availability
              permits.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">3. Cancellations &amp; Date Changes</h2>
            <p>
              Direct bookings may be modified or cancelled without penalty up to 7 days prior
              to arrival. Changes made within 7 days of check-in may incur a one-night fee
              during peak highland seasons.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">4. Sanctuary Etiquette</h2>
            <p>
              To preserve the tranquil atmosphere of our hillside gardens and 24 suites, we
              kindly ask all guests to keep shared verandas peaceful after 10:00 PM. For
              questions regarding private events or extended stays, contact{" "}
              <a
                href={`mailto:${BRAND.reservationsEmail}`}
                className="text-[var(--olive)] underline underline-offset-4"
              >
                {BRAND.reservationsEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
