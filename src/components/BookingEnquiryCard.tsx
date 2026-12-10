"use client";

import React, { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl, SERVICES_LIST } from "@/data/brand";
import { ROOMS } from "@/data/rooms";

interface BookingEnquiryCardProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  defaultRoom?: string;
  showServices?: boolean;
}

export function BookingEnquiryCard({
  id = "booking",
  eyebrow = "BOOKING FORM",
  title = "Make your stay yours",
  subtitle = "Tell us a little about your visit and our team will help you find the right room.",
  submitLabel = "Request Availability",
  defaultRoom = "No preference",
  showServices = false,
}: BookingEnquiryCardProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 guests");
  const [roomPref, setRoomPref] = useState(defaultRoom);
  const [servicePref, setServicePref] = useState("None for now");
  const [requests, setRequests] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const estimate = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (nights <= 0 || nights > 60) return null;
    const room = ROOMS.find((r) => r.name === roomPref);
    if (!room) return { nights, total: null };
    return { nights, total: nights * room.price };
  }, [checkIn, checkOut, roomPref]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Hello KANDARA Reservations — I would like to enquire about a stay.\nName: ${
      fullName || "Guest"
    }\nDates: ${checkIn || "Flexible"} to ${checkOut || "Flexible"}\nGuests: ${guests}\nRoom: ${roomPref}${
      showServices && servicePref !== "None for now" ? `\nService: ${servicePref}` : ""
    }${requests ? `\nNotes: ${requests}` : ""}`
  );

  return (
    <div
      id={id}
      className="overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--white)] grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_46px_-26px_rgba(34,38,27,0.14)]"
    >
      {/* Left Sage Olive Information Panel (matching Journova step 214) */}
      <div className="lg:col-span-5 bg-[var(--olive-mid)] text-[var(--sand)] p-7 sm:p-10 flex flex-col justify-between gap-10">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="h-[6px] w-[6px] rounded-full bg-[var(--amber)]" aria-hidden="true" />
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--sand)]/90">
              {eyebrow}
            </span>
          </div>
          <h3
            className="mt-4 text-[32px] sm:text-[38px] font-normal leading-[1.12] text-[var(--white)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {title}
          </h3>
          <p className="mt-3.5 text-[14px] leading-[1.65] text-[var(--sand)]/90">
            {subtitle}
          </p>

          <ul className="mt-8 space-y-4 text-[14px] text-[var(--white)]">
            {[
              "Personal reply from our reservations team",
              "Flexible arrival and departure requests",
              "Help arranging transfers and services",
            ].map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/18">
                  <Check className="h-3 w-3 text-[var(--sand)]" strokeWidth={2.2} />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-white/20">
          <p className="text-[13px] text-[var(--sand)]/80">Prefer to talk?</p>
          <a
            href={BRAND.phoneHref}
            className="mt-1.5 block text-[22px] sm:text-[24px] text-[var(--white)] hover:text-[var(--sand)] transition-colors"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {BRAND.phone}
          </a>
          <a
            href={`mailto:${BRAND.reservationsEmail}`}
            className="mt-1 inline-block text-[14px] text-[var(--sand)]/90 hover:text-[var(--white)] transition-colors"
          >
            {BRAND.reservationsEmail}
          </a>
        </div>
      </div>

      {/* Right Crisp White Form Panel */}
      <div className="lg:col-span-7 p-7 sm:p-10 bg-[var(--white)]">
        {submitted ? (
          <div className="h-full flex flex-col justify-center py-6 space-y-5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--sage-soft)] text-[var(--olive)]">
              <Check className="h-6 w-6" strokeWidth={2} />
            </span>
            <h4 className="type-h3">Your stay enquiry is with our team</h4>
            <p className="type-body max-w-[480px]">
              Thank you, <strong className="font-medium text-[var(--ink)]">{fullName}</strong>. Our Ella reservations host will review availability for{" "}
              <strong className="font-medium text-[var(--ink)]">{roomPref}</strong> ({guests}) and reply to{" "}
              <strong className="font-medium text-[var(--ink)]">{email}</strong> within a few hours.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappSummary}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-pill--primary"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-pill btn-pill--outline"
              >
                Edit Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`${id}-name`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Full name*
                </label>
                <input
                  id={`${id}-name`}
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Smith"
                  className="field-kandara"
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-email`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Email address*
                </label>
                <input
                  id={`${id}-email`}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="field-kandara"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`${id}-checkin`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Check-in date*
                </label>
                <input
                  id={`${id}-checkin`}
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="field-kandara"
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-checkout`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Check-out date*
                </label>
                <input
                  id={`${id}-checkout`}
                  type="date"
                  required
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="field-kandara"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`${id}-guests`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Number of guests
                </label>
                <select
                  id={`${id}-guests`}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="field-kandara"
                >
                  <option value="1 guest">1 guest</option>
                  <option value="2 guests">2 guests</option>
                  <option value="3 guests">3 guests</option>
                  <option value="4 guests">4 guests</option>
                  <option value="5+ guests">5+ guests</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`${id}-room`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Room preference
                </label>
                <select
                  id={`${id}-room`}
                  value={roomPref}
                  onChange={(e) => setRoomPref(e.target.value)}
                  className="field-kandara"
                >
                  <option value="No preference">No preference</option>
                  {ROOMS.map((room) => (
                    <option key={room.slug} value={room.name}>
                      {room.name} ({room.priceLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {showServices && (
              <div>
                <label
                  htmlFor={`${id}-service`}
                  className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Services you are interested in
                </label>
                <select
                  id={`${id}-service`}
                  value={servicePref}
                  onChange={(e) => setServicePref(e.target.value)}
                  className="field-kandara"
                >
                  <option value="None for now">None for now</option>
                  {SERVICES_LIST.map((svc) => (
                    <option key={svc.title} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="Breakfast & In-room Dining">Breakfast &amp; In-room Dining</option>
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor={`${id}-requests`}
                className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
              >
                Special requests (optional)
              </label>
              <textarea
                id={`${id}-requests`}
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Arrival time, celebrations, dietary notes or anything else"
                className="field-kandara"
              />
            </div>

            {estimate && (
              <div className="rounded-[12px] bg-[var(--sage-soft)] px-4 py-3 text-[13px] text-[var(--olive)] flex flex-wrap items-center justify-between gap-2">
                <span>
                  {estimate.nights} {estimate.nights === 1 ? "night" : "nights"} · {guests} · Breakfast included
                </span>
                {estimate.total !== null && (
                  <span className="font-medium">Estimated from ${estimate.total}</span>
                )}
              </div>
            )}

            <button type="submit" className="btn-pill btn-pill--primary w-full">
              {submitLabel}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
