"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Compass } from "lucide-react";
import { BRAND } from "@/data/brand";
import { BrandWordmark } from "./BrandMark";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[var(--olive-dark)] text-[var(--sand)] pt-[80px] md:pt-[100px] pb-9">
      <div className="container-kandara">
        {/* Top Row: Editorial Statement + Newsletter Glass Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-14 md:pb-16 border-b border-white/15">
          <div className="lg:col-span-7 max-w-[680px]">
            <h2
              className="text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.12] tracking-[-0.015em] text-[var(--sand)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              A thoughtful place to pause, recharge and feel at home.
            </h2>
            <p className="mt-5 text-[15px] text-[var(--sand-glass)] leading-[1.65] max-w-[480px]">
              Discover KANDARA, where considered botanical design meets genuine highland hospitality.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[22px] border border-white/12 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--amber)]">
                NEWSLETTER
              </p>
              <h4
                className="mt-2.5 text-[24px] font-normal leading-[1.25] text-[var(--sand)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                A little KANDARA in your inbox
              </h4>
              <p className="mt-2 text-[14px] leading-[1.6] text-[var(--sand-glass)]">
                Sign up for occasional notes, seasonal offers and inspiration for your next escape.
              </p>

              {subscribed ? (
                <div className="mt-5 rounded-[14px] border border-[var(--amber)]/40 bg-white/[0.06] px-4 py-3.5 text-[14px] text-[var(--sand)]">
                  Thank you for subscribing. We look forward to sharing our next seasonal note with you.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Your email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full h-[50px] rounded-full border border-white/20 bg-white/[0.08] px-5 text-[14px] text-[var(--sand)] placeholder:text-[var(--sand-glass)] focus:border-[var(--sand)] focus:outline-none transition-colors"
                  />
                  <button type="submit" className="btn-pill btn-pill--sand w-full">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Middle Row: 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/15">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="KANDARA home" className="inline-block">
              <BrandWordmark light />
            </Link>
            <p className="text-[14px] leading-[1.65] text-[var(--sand-glass)] max-w-[280px]">
              {BRAND.address}
            </p>
            <div className="space-y-1.5 text-[14px]">
              <div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[var(--sand)]/90 hover:text-[var(--amber)] transition-colors"
                >
                  {BRAND.email}
                </a>
              </div>
              <div>
                <a
                  href={BRAND.phoneHref}
                  className="text-[var(--sand)]/90 hover:text-[var(--amber)] transition-colors"
                >
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h6 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--amber)]">
              EXPLORE
            </h6>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/about-us" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-team" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Rooms
                </Link>
              </li>
              <li>
                <Link href="/accommodation" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  The Stay
                </Link>
              </li>
              <li>
                <Link href="/our-services" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Your Stay */}
          <div className="lg:col-span-3">
            <h6 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--amber)]">
              YOUR STAY
            </h6>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/contact-us#booking" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Book Your Stay
                </Link>
              </li>
              <li>
                <Link href="/accommodation" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Guest Information
                </Link>
              </li>
              <li>
                <Link href="/our-services#faqs" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/journal" className="text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors">
                  Journal
                </Link>
              </li>
              <li className="pt-1 text-[var(--sand-glass)]">
                Front desk: {BRAND.frontDeskHours}
              </li>
            </ul>
          </div>

          {/* Col 4: Follow */}
          <div className="lg:col-span-3">
            <h6 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--amber)]">
              FOLLOW
            </h6>
            <ul className="mt-4 space-y-3 text-[14px]">
              {BRAND.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 text-[var(--sand)]/85 hover:text-[var(--white)] transition-colors"
                  >
                    {item.icon === "instagram" && (
                      <Instagram className="h-4 w-4 text-[var(--amber)] shrink-0" strokeWidth={1.6} />
                    )}
                    {item.icon === "pinterest" && (
                      <Compass className="h-4 w-4 text-[var(--amber)] shrink-0" strokeWidth={1.6} />
                    )}
                    {item.icon === "facebook" && (
                      <Facebook className="h-4 w-4 text-[var(--amber)] shrink-0" strokeWidth={1.6} />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--sand-glass)]">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[var(--sand)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[var(--sand)] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy#cookies" className="hover:text-[var(--sand)] transition-colors">
              Cookie Preferences
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
