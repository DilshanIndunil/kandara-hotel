import React from "react";
import type { TeamMember } from "@/data/team";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex flex-col gap-4">
      <div className="aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[var(--sand)]">
        <img
          src={member.image}
          alt={`${member.name}, ${member.role}`}
          className="photo-zoom object-top"
          loading="lazy"
        />
      </div>

      <div className="px-1 space-y-1.5">
        <h6 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--olive-mid)]">
          {member.role}
        </h6>
        <h4 className="type-h4 !text-[var(--ink)]">{member.name}</h4>
        <p className="type-body pt-0.5">{member.bio}</p>
      </div>
    </article>
  );
}
