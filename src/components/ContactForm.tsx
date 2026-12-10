"use client";

import React, { useState } from "react";
import { Check, Clock, Mail, MapPin, Phone, CalendarCheck } from "lucide-react";
import { BRAND } from "@/data/brand";

export function ContactMessageForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Booking");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-[22px] bg-[var(--white)] border border-[var(--line)] p-8 sm:p-10 space-y-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--sage-soft)] text-[var(--olive)]">
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>
        <h3 className="type-h3">Message received</h3>
        <p className="type-body text-[15px]">
          Thank you, <strong className="font-medium text-[var(--ink)]">{firstName}</strong>. Your
          note regarding <strong className="font-medium text-[var(--ink)]">{topic}</strong> has
          been received by our Ella front desk team and we will reply to{" "}
          <strong className="font-medium text-[var(--ink)]">{email}</strong> as soon as possible.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setMessage("");
            }}
            className="btn-pill btn-pill--outline"
          >
            Send Another Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[22px] bg-[var(--white)] border border-[var(--line)] p-7 sm:p-10 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-first"
            className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
          >
            First name*
          </label>
          <input
            id="contact-first"
            type="text"
            required
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            className="field-kandara"
          />
        </div>
        <div>
          <label
            htmlFor="contact-last"
            className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
          >
            Last name
          </label>
          <input
            id="contact-last"
            type="text"
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            className="field-kandara"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
          >
            Email address*
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="field-kandara"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
          >
            Phone number (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 000 0000"
            className="field-kandara"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
        >
          What can we help with?
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="field-kandara"
        >
          <option value="Booking">Booking</option>
          <option value="Existing reservation">Existing reservation</option>
          <option value="General enquiry">General enquiry</option>
          <option value="Special request">Special request</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[13px] font-medium text-[var(--ink)] mb-1.5"
        >
          Message*
        </label>
        <textarea
          id="contact-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your plans, preferred dates or any questions"
          className="field-kandara"
        />
      </div>

      <button type="submit" className="btn-pill btn-pill--primary w-full">
        Send Message
      </button>

      <p className="text-[12px] text-[var(--muted)] text-center">
        Thank you for reaching out. Your message will be received by our team and we will reply
        as soon as possible.
      </p>
    </form>
  );
}

export function ContactInfoCards() {
  const items = [
    {
      label: "Phone",
      value: BRAND.phone,
      href: BRAND.phoneHref,
      icon: Phone,
    },
    {
      label: "Email",
      value: BRAND.email,
      href: `mailto:${BRAND.email}`,
      icon: Mail,
    },
    {
      label: "Reservations",
      value: BRAND.reservationsEmail,
      href: `mailto:${BRAND.reservationsEmail}`,
      icon: CalendarCheck,
    },
    {
      label: "Address",
      value: BRAND.address,
      href: BRAND.mapsUrl,
      icon: MapPin,
      external: true,
    },
    {
      label: "Front desk",
      value: BRAND.frontDeskHours,
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="rounded-[18px] bg-[var(--white)] border border-[var(--line)] p-5 flex items-start gap-4"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--sage-soft)] text-[var(--olive)]">
              <Icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <div>
              <h5 className="text-[14px] font-medium text-[var(--ink)]">{item.label}</h5>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="mt-0.5 block text-[14px] text-[var(--muted)] hover:text-[var(--olive)] transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-0.5 text-[14px] text-[var(--muted)]">{item.value}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
