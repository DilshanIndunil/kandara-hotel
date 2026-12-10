import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { Eyebrow } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found. Explore rooms, services, or return to the KANDARA homepage.",
};

export default function NotFound() {
  return (
    <section className="bg-[var(--linen)] py-20 md:py-28">
      <div className="container-kandara text-center">
        <p
          className="text-[88px] sm:text-[120px] font-normal leading-none tracking-[-0.03em] text-[var(--olive-mid)]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          404
        </p>

        <div className="mt-4">
          <Eyebrow centered>PAGE NOT FOUND</Eyebrow>
        </div>

        <h1 className="mt-4 type-h2">Looks like this page took a detour</h1>
        <p className="mt-4 mx-auto max-w-[540px] type-lead">
          The page you are looking for may have moved, been renamed or is no longer available.
          No worries, your next {BRAND.name} moment is just a click away.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link href="/" className="btn-pill btn-pill--primary w-full sm:w-auto">
            Back to Homepage
          </Link>
          <Link href="/rooms" className="btn-pill btn-pill--outline w-full sm:w-auto">
            Explore Our Rooms
          </Link>
        </div>

        <div className="mx-auto mt-14 max-w-[780px] rounded-[24px] bg-[var(--white)] border border-[var(--line)] p-8 sm:p-10">
          <h4 className="type-h4 !text-[var(--ink)]">Find your way back</h4>
          <p className="mt-2 type-body">You might be looking for one of these pages.</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: `Discover ${BRAND.name}`, href: "/about-us" },
              { label: "Explore Rooms", href: "/rooms" },
              { label: "The Stay", href: "/accommodation" },
              { label: "Our Services", href: "/our-services" },
              { label: "Our Team", href: "/our-team" },
              { label: "Contact Our Team", href: "/contact-us" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="btn-pill btn-pill--soft !min-h-[42px] !px-5 !py-2 !text-[13px]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
