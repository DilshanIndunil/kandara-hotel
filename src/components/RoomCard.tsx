import React from "react";
import Link from "next/link";
import type { RoomItem } from "@/data/rooms";

export function RoomCard({ room }: { room: RoomItem }) {
  return (
    <article className="surface-card group h-full flex flex-col overflow-hidden p-3">
      {/* Rounded Photo Frame with Frosted Rate Pill (exact Journova step 136/143) */}
      <Link
        href={`/rooms/${room.slug}`}
        className="relative block aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[var(--sand)]"
      >
        <img
          src={room.image}
          alt={room.name}
          className="photo-zoom"
          loading="lazy"
        />
        <span className="glass-badge absolute top-3.5 left-3.5 px-3.5 py-1.5 text-[12px] font-medium text-[var(--ink)]">
          {room.priceLabel}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
        <div>
          <p className="text-[12px] font-normal tracking-[0.01em] text-[var(--muted)]">
            {room.specsLine}
          </p>
          <h4 className="mt-2 type-h4 !text-[var(--ink)]">
            <Link
              href={`/rooms/${room.slug}`}
              className="hover:text-[var(--olive)] transition-colors duration-200"
            >
              {room.name}
            </Link>
          </h4>
          <p className="mt-2.5 type-body">{room.shortDescription}</p>
        </div>

        <div className="mt-6">
          <Link
            href={`/rooms/${room.slug}`}
            className="btn-pill btn-pill--outline w-full"
          >
            Check Availability
          </Link>
        </div>
      </div>
    </article>
  );
}
