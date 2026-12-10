export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  featuredOnAbout?: boolean;
}

export const FOUNDER_MESSAGE = {
  eyebrow: "A WELCOME, WITH INTENTION",
  quote:
    "“KANDARA was created around the belief that a stay should feel considered, comfortable and genuinely welcoming. We have brought together the details we value most: spaces with quiet botanical character, people who truly care and hospitality that makes travel feel easier. We hope you leave feeling rested, inspired and already looking forward to returning.”",
  name: "Rohan De Silva",
  role: "Founder & Host",
  image: "/images/team-1.jpg",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Rohan De Silva",
    role: "FOUNDER & MANAGING DIRECTOR",
    bio: "Guides the KANDARA vision and ensures every part of the guest experience reflects our quiet hill-country values.",
    image: "/images/team-1.jpg",
    featuredOnAbout: true,
  },
  {
    name: "Ananya Perera",
    role: "GUEST EXPERIENCE MANAGER",
    bio: "Coordinates the guest journey, from pre-arrival notes and scenic train advice to thoughtful local recommendations.",
    image: "/images/team-2.jpg",
    featuredOnAbout: true,
  },
  {
    name: "Kavinda Fernando",
    role: "FRONT DESK LEAD",
    bio: "Makes arrivals and departures feel simple, warm and unhurried from the first cup of welcome tea.",
    image: "/images/team-3.jpg",
    featuredOnAbout: true,
  },
  {
    name: "Nadeesha Jayawardena",
    role: "GUEST RELATIONS & CONCIERGE",
    bio: "Helps guests discover hidden tea trails, artisan workshops and quiet viewpoints across the Ella ridge.",
    image: "/images/team-4.jpg",
    featuredOnAbout: true,
  },
  {
    name: "Malith Rajapaksa",
    role: "FOOD & BEVERAGE MANAGER",
    bio: "Shapes the seasonal dining experience, from slow orchard breakfasts to candlelit highland dinners.",
    image: "/images/team-5.jpg",
  },
  {
    name: "Dilini Senanayake",
    role: "HOUSEKEEPING SUPERVISOR",
    bio: "Ensures every room, linen sheet and shared botanical corner feels fresh, serene and ready to welcome you.",
    image: "/images/team-6.jpg",
  },
  {
    name: "Tharindu Wickramasinghe",
    role: "WELLNESS COORDINATOR",
    bio: "Supports guests making time for breathwork, herbal soaking rituals, gentle movement and restorative rest.",
    image: "/images/team-7.jpg",
  },
  {
    name: "Ishara Mendis",
    role: "OPERATIONS MANAGER",
    bio: "Keeps every behind-the-scenes rhythm running smoothly so your stay feels effortless from dawn to dusk.",
    image: "/images/team-8.jpg",
  },
];
