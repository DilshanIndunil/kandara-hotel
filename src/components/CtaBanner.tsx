import React from "react";
import Link from "next/link";
import { Eyebrow } from "./SectionHeader";
import { RevealMedia } from "./MotionPrimitives";

export function CtaBanner({
  eyebrow = "BOOK YOUR STAY",
  title = "Your next good stay starts here",
  subtitle = "Make room for a change of pace. Find your KANDARA stay and let us take care of the details.",
  ctaLabel = "Book Your Stay",
  ctaHref = "/contact-us#booking",
  image = "/images/cta-courtyard.jpg",
  mobileImage = "/images/cta-courtyard-mobile.jpg",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
  mobileImage?: string;
}) {
  return (
    <section className="py-16 md:py-24 bg-[var(--linen)]">
      <div className="container-kandara">
        <RevealMedia y={60} delay={0} duration={900}>
          <div className="relative overflow-hidden rounded-[24px] min-h-[380px] sm:min-h-[430px] flex items-center justify-center text-center px-6 py-16 sm:px-12">
            {/* Single-Download Responsive Picture */}
            <picture className="absolute inset-0 h-full w-full pointer-events-none">
              <source media="(max-width: 767px)" srcSet={mobileImage} />
              <img
                src={image}
                alt="Evening botanical courtyard at KANDARA Ella"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </picture>

            {/* Atmospheric Deep Olive Vignette Scrim */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(26, 30, 18, 0.56) 0%, rgba(26, 30, 18, 0.68) 100%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-[880px]">
              <Eyebrow light centered>
                {eyebrow}
              </Eyebrow>
              <h2
                className="mt-4 text-[34px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.08] tracking-[-0.015em] text-[var(--white)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {title}
              </h2>
              <p className="mt-4 mx-auto max-w-[520px] text-[15px] sm:text-[16px] leading-[1.65] text-[var(--sand)]/90">
                {subtitle}
              </p>
              <div className="mt-8">
                <Link href={ctaHref} className="btn-pill btn-pill--sand">
                  {ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </RevealMedia>
      </div>
    </section>
  );
}
