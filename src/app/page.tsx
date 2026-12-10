import React from "react";
import Link from "next/link";
import { BedDouble, Coffee, Flower2, Sprout } from "lucide-react";
import {
  BRAND,
  EXPERIENCE_HIGHLIGHTS,
  GUEST_STORIES,
  SIGNATURE_EXPERIENCES,
} from "@/data/brand";
import { ROOMS } from "@/data/rooms";
import { RevealMedia, RevealText } from "@/components/MotionPrimitives";
import { Eyebrow, SectionHeader } from "@/components/SectionHeader";
import { StatsBand } from "@/components/StatsBand";
import { RoomCard } from "@/components/RoomCard";
import { GuestStoriesGrid } from "@/components/GuestStoriesGrid";
import { CtaBanner } from "@/components/CtaBanner";

function HighlightIcon({ kind }: { kind: string }) {
  const cls = "h-5 w-5 text-[var(--amber)]";
  switch (kind) {
    case "flower":
      return <Flower2 className={cls} strokeWidth={1.6} />;
    case "sprout":
      return <Sprout className={cls} strokeWidth={1.6} />;
    case "coffee":
      return <Coffee className={cls} strokeWidth={1.6} />;
    default:
      return <BedDouble className={cls} strokeWidth={1.6} />;
  }
}

export default function HomePage() {
  const featuredRooms = ROOMS.filter((r) => r.featured).slice(0, 3);

  return (
    <div className="bg-[var(--linen)]">
      {/* 1. ARCHITECTURAL BOTANICAL HERO (Verbatim Journova 0/150/250/300ms Cascade) */}
      <section className="pt-14 sm:pt-20 pb-14 md:pb-20">
        <div className="container-kandara">
          <div className="mx-auto max-w-[1040px] text-center">
            <RevealText immediate y={30} delay={0}>
              <h1 className="type-hero">
                <span className="inline-flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-2.5">
                  <span>A stay</span>
                  <span
                    className="inline-flex h-[42px] w-[96px] sm:h-[58px] sm:w-[132px] lg:h-[68px] lg:w-[154px] overflow-hidden rounded-full bg-[var(--white)] shadow-[0_14px_30px_-14px_rgba(34,38,27,0.22)] align-middle shrink-0"
                    aria-hidden="true"
                  >
                    <img
                      src="/images/hero-pill-leaf.jpg"
                      alt=""
                      className="h-full w-full object-cover"
                      fetchPriority="high"
                    />
                  </span>
                  <span>worth slowing</span>
                  <span
                    className="inline-block h-[26px] w-[26px] sm:h-[36px] sm:w-[36px] lg:h-[42px] lg:w-[42px] rounded-full bg-[var(--amber)] align-middle shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 sm:mt-3 inline-flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-2.5">
                  <span>down for</span>
                  <span
                    className="inline-flex h-[42px] w-[96px] sm:h-[58px] sm:w-[132px] lg:h-[68px] lg:w-[154px] overflow-hidden rounded-full bg-[var(--sand)] shadow-[0_14px_30px_-14px_rgba(34,38,27,0.22)] align-middle shrink-0"
                    aria-hidden="true"
                  >
                    <img
                      src="/images/hero-pill-garden.jpg"
                      alt=""
                      className="h-full w-full object-cover"
                      fetchPriority="high"
                    />
                  </span>
                </span>
              </h1>
            </RevealText>

            <RevealText immediate y={40} delay={150}>
              <p className="mt-7 mx-auto max-w-[590px] type-lead">
                Discover a more thoughtful kind of getaway. {BRAND.name} brings together
                considered botanical design, warm highland hospitality and the little details
                that make every stay feel like your own.
              </p>
            </RevealText>

            <RevealText immediate y={40} delay={250}>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link href="/rooms" className="btn-pill btn-pill--primary w-full sm:w-auto">
                  Explore Our Rooms
                </Link>
                <Link href="/about-us" className="btn-pill btn-pill--outline w-full sm:w-auto">
                  Discover {BRAND.name}
                </Link>
              </div>
            </RevealText>

            <RevealText immediate y={40} delay={300}>
              <p className="mt-6 mx-auto max-w-[300px] sm:max-w-none text-balance text-[13px] tracking-[0.01em] text-[var(--olive-mid)]">
                Boutique comfort • Thoughtful details • Personal hosting
              </p>
            </RevealText>
          </div>

          {/* 2. ASYMMETRIC 3-COLUMN GALLERY + INTRO COPY (Verbatim Journova 100/200/300ms Cascade) */}
          <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Left Tall Bedroom Photo */}
            <RevealMedia immediate y={60} delay={100} className="md:col-span-4 h-full">
              <div className="h-full overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[4/4.2] md:aspect-auto md:min-h-[430px]">
                <img
                  src="/images/hero-room-left.jpg"
                  alt="Warm teak-slatted bedroom suite at KANDARA Ella"
                  className="photo-zoom"
                  fetchPriority="high"
                />
              </div>
            </RevealMedia>

            {/* Center Tall Linen Bed Photo */}
            <RevealMedia immediate y={60} delay={200} className="md:col-span-4 h-full">
              <div className="h-full overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[4/4.2] md:aspect-auto md:min-h-[430px]">
                <img
                  src="/images/hero-linen.jpg"
                  alt="Sunlit organic washed linen bed against warm plaster wall"
                  className="photo-zoom"
                  fetchPriority="high"
                />
              </div>
            </RevealMedia>

            {/* Right Column: Shower Photo + Intro Copy + CTA */}
            <RevealMedia immediate y={60} delay={300} className="md:col-span-4 h-full">
              <div className="h-full flex flex-col justify-between gap-6">
                <div className="overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[16/10]">
                  <img
                    src="/images/hero-shower.jpg"
                    alt="Minimalist travertine rain shower with trailing botanical vines"
                    className="photo-zoom"
                    fetchPriority="high"
                  />
                </div>

                <div className="flex flex-col items-start justify-center flex-1 py-1">
                  <p className="type-body text-[15px] leading-[1.68]">
                    Every stay at {BRAND.name} is shaped around calm spaces, natural
                    materials and a team that genuinely cares. Unpack, settle in and let the
                    pace of your days soften a little.
                  </p>
                  <div className="mt-5">
                    <Link href="/about-us" className="btn-pill btn-pill--outline">
                      Get to Know Us
                    </Link>
                  </div>
                </div>
              </div>
            </RevealMedia>
          </div>

          {/* Guest Rating & Editorial Quote Strip (Verbatim Journova delay 100ms, y 40px) */}
          <RevealText
            y={40}
            delay={100}
            className="mt-12 md:mt-16 py-8 border-y border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
          >
            <div className="lg:col-span-4 flex items-center gap-4">
              <div className="flex items-center gap-2 shrink-0">
                {["/images/team-2.jpg", "/images/team-3.jpg", "/images/team-4.jpg"].map(
                  (src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Welcomed guest portrait ${idx + 1}`}
                      className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
                      loading="lazy"
                    />
                  )
                )}
              </div>
              <div>
                <h5 className="text-[16px] font-medium text-[var(--ink)] leading-snug">
                  4.9/5 guest rating
                </h5>
                <p className="text-[13px] text-[var(--muted)]">
                  From 10K+ guests welcomed
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h4
                className="text-[22px] sm:text-[26px] font-normal leading-[1.35] text-[var(--ink)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                “A lovely balance of comfort and character. It felt personal from the moment
                we arrived.” — Sofia L.
              </h4>
            </div>
          </RevealText>
        </div>
      </section>

      {/* 3. SIGNATURE EXPERIENCES (4 Tall Portrait Overlay Cards) */}
      <section className="py-16 md:py-24 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="SIGNATURE EXPERIENCES"
            title={`The ${BRAND.name} feeling`}
            subtitle="From quiet corners to considered comforts, every part of your stay is designed to help you settle in and feel away from the everyday."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SIGNATURE_EXPERIENCES.map((exp, idx) => (
              <RevealMedia key={exp.number} y={50} delay={50 + idx * 80}>
                <Link
                  href={exp.href}
                  className="exp-card block h-[450px] lg:h-[480px] w-full bg-[var(--olive-dark)]"
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="photo-zoom"
                    loading="lazy"
                  />
                  {/* Verbatim Journova bottom gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(26, 30, 18, 0.05) 20%, rgba(26, 30, 18, 0.82) 100%)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Top-left frosted glass circular number badge */}
                  <span className="glass-badge-dark absolute top-5 left-5 inline-flex h-10 w-10 items-center justify-center text-[13px] font-medium text-[var(--sand)]">
                    {exp.number}
                  </span>

                  {/* Bottom Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                    <h4
                      className="text-[24px] font-normal leading-[1.2] text-[var(--white)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {exp.title}
                    </h4>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[var(--sand)]/85">
                      {exp.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2.5 text-[13px] font-medium text-[var(--amber)]">
                      <span
                        className="inline-block h-[1px] w-[22px] bg-[var(--amber)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{exp.ctaLabel}</span>
                    </span>
                  </div>
                </Link>
              </RevealMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT KANDARA (White Band — Split Lobby Photo + Floating 24 Rooms Badge) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealMedia y={60} delay={0} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[24px] bg-[var(--sand)] aspect-[4/3.8]">
                <img
                  src="/images/about-lobby.jpg"
                  alt="Warm timber-panelled botanical lounge at KANDARA"
                  className="photo-zoom"
                  loading="lazy"
                />
                <div className="glass-stat-card absolute bottom-5 left-5 px-6 py-4 min-w-[235px]">
                  <h3
                    className="text-[36px] font-normal leading-none text-[var(--olive)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    24
                  </h3>
                  <p className="mt-1.5 whitespace-nowrap text-[13px] text-[var(--muted)]">
                    Thoughtfully designed rooms
                  </p>
                </div>
              </div>
            </RevealMedia>

            <div className="lg:col-span-6 max-w-[540px]">
              <RevealText y={40} delay={0}>
                <Eyebrow>ABOUT {BRAND.name}</Eyebrow>
                <h2 className="mt-4 type-h2">Welcome to {BRAND.name}</h2>
                <p className="mt-5 type-lead">
                  We believe a great stay is more than a beautiful room. It is the feeling of
                  being expected, the comfort of thoughtful details and the freedom to make the
                  place your own. {BRAND.name} was created in the quiet hills of Ella for
                  travellers who value calm, botanical character and genuine hospitality.
                </p>
              </RevealText>
              <RevealText y={40} delay={200} className="mt-8">
                <Link href="/about-us" className="btn-pill btn-pill--outline">
                  Get to Know Us
                </Link>
              </RevealText>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE KANDARA EXPERIENCE (Full-Width Deep Olive #4f5b33 Band — Verbatim 0/80/160/240ms Row Cascade) */}
      <section className="py-20 md:py-28 bg-[var(--olive)] text-[var(--sand)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <RevealText y={40} delay={0}>
                <Eyebrow light centered={false} className="justify-center lg:justify-start">
                  THE {BRAND.name} EXPERIENCE
                </Eyebrow>
                <h2 className="mt-4 type-h2 !text-[var(--sand)]">
                  Thoughtfully considered, beautifully simple
                </h2>
                <p className="mt-5 type-lead !text-[var(--sand-glass)]">
                  Whether you are here for a highland weekend, a creative retreat or a longer
                  escape, enjoy the balance of privacy, comfort and attentive hosting.
                </p>
              </RevealText>
              <RevealText y={40} delay={200} className="mt-8">
                <Link href="/accommodation" className="btn-pill btn-pill--sand">
                  Explore All Amenities
                </Link>
              </RevealText>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/15 border-b border-white/15">
                {EXPERIENCE_HIGHLIGHTS.map((item, idx) => (
                  <RevealText key={item.label} y={30} delay={idx * 80}>
                    <div className="flex items-center gap-5 py-6">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12">
                        <HighlightIcon kind={item.icon} />
                      </span>
                      <h5 className="text-[16px] sm:text-[18px] font-medium text-[var(--sand)]">
                        {item.label}
                      </h5>
                    </div>
                  </RevealText>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DINING (Warm Linen Band — Verbatim Journova Dual Asymmetric Photo Reveal y:60@0ms + y:80@150ms) */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <RevealText y={40} delay={0}>
                <Eyebrow>DINING</Eyebrow>
                <h2 className="mt-4 type-h2">
                  Good food.
                  <br />
                  Unhurried moments.
                </h2>
                <p className="mt-5 max-w-[500px] type-lead">
                  Start with a slow highland breakfast, take a pause over a garden lunch or
                  settle in for an easy candlelit evening meal. Our kitchen celebrates local
                  hill-country produce, warm spice and the pleasure of taking your time.
                </p>
              </RevealText>
              <RevealText y={40} delay={200} className="mt-8">
                <Link href="/accommodation#breakfast" className="btn-pill btn-pill--primary">
                  Explore Dining
                </Link>
              </RevealText>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 sm:gap-5 items-center">
                <RevealMedia y={60} delay={0} className="col-span-7">
                  <div className="overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[3/4.2]">
                    <img
                      src="/images/dining-1.jpg"
                      alt="Sunlit botanical dining salon with timber tables and indoor greenery"
                      className="photo-zoom"
                      loading="lazy"
                    />
                  </div>
                </RevealMedia>
                <RevealMedia y={80} delay={150} className="col-span-5">
                  <div className="overflow-hidden rounded-[22px] bg-[var(--sand)] aspect-[3/4.5]">
                    <img
                      src="/images/dining-2.jpg"
                      alt="Artisanal breakfast tray with fresh flowers, croissant and orchard fruit"
                      className="photo-zoom"
                      loading="lazy"
                    />
                  </div>
                </RevealMedia>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AT A GLANCE (Full-Width Pale Sage #e7eadd Stats Band) */}
      <StatsBand />

      {/* 8. FEATURED ROOMS (Warm Linen Band — 3 White Room Cards) */}
      <section className="py-20 md:py-28 bg-[var(--linen)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="FEATURED ROOMS"
            title="Stay your way"
            subtitle="Choose the space that suits your rhythm, from intimate rooms for two to generous suites made for longer escapes."
          />

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRooms.map((room, idx) => (
              <RevealMedia key={room.slug} y={50} delay={50 + idx * 80} className="h-full">
                <RoomCard room={room} />
              </RevealMedia>
            ))}
          </div>

          <RevealText y={40} delay={100} className="mt-12 text-center">
            <Link href="/rooms" className="btn-pill btn-pill--outline">
              View All Rooms
            </Link>
          </RevealText>
        </div>
      </section>

      {/* 9. GUEST STORIES (White Band — 3 Sage Olive Testimonial Cards) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-kandara">
          <SectionHeader
            eyebrow="GUEST STORIES"
            title="The best part is hearing it from you"
            subtitle="A stay is remembered in moments: a warm welcome, a restful night and a team that makes things feel easy."
          />

          <div className="mt-12 md:mt-14">
            <GuestStoriesGrid stories={GUEST_STORIES} />
          </div>
        </div>
      </section>

      {/* 10. CLOSING COURTYARD BOOKING BANNER */}
      <CtaBanner />
    </div>
  );
}
