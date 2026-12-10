import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND.name} collects, protects, and uses guest booking and enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[var(--linen)] pt-14 sm:pt-20 pb-20 md:pb-28">
      <div className="container-kandara">
        <SectionHeader
          eyebrow="LEGAL"
          title="Privacy Policy"
          subtitle="Last updated: October 2026"
          as="h1"
          immediate
        />

        <div className="mx-auto mt-12 max-w-[780px] rounded-[24px] bg-[var(--white)] border border-[var(--line)] p-7 sm:p-12 space-y-8 text-[15px] leading-[1.75] text-[var(--muted)]">
          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">1. Information We Collect</h2>
            <p>
              When you submit a stay enquiry, subscribe to our seasonal notes, or message{" "}
              {BRAND.name}, we collect only the contact details and stay preferences you
              choose to share — such as your name, email address, phone number, preferred
              check-in dates, room preference, and dietary or arrival notes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">2. How We Use Your Details</h2>
            <p>
              Your details are used solely by our Ella reservations and guest relations team
              to confirm availability, arrange transfers or dining preferences, and respond
              personally to your messages. We never sell or rent guest data to third parties.
            </p>
          </section>

          <section id="cookies" className="space-y-3 scroll-mt-28">
            <h2 className="type-h4 !text-[var(--ink)]">3. Cookie Preferences</h2>
            <p>
              This website uses only minimal technical cookies necessary for smooth page
              delivery and form usability. We do not run invasive advertising trackers or
              third-party behavioural profiling.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="type-h4 !text-[var(--ink)]">4. Your Rights &amp; Contact</h2>
            <p>
              You may request access to, correction of, or deletion of your enquiry records
              at any time by writing to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[var(--olive)] underline underline-offset-4"
              >
                {BRAND.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
