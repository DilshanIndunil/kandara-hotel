export interface JournalArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
  ideasHeading: string;
  ideas: string[];
  closing: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "a-slower-way-to-explore-the-hill-country",
    category: "Slow Travel",
    date: "October 28, 2026",
    readTime: "5 min read",
    title: "A slower way to explore the hill country",
    excerpt:
      "A few simple ways to leave room for discovery and enjoy Ella and its misty ridge trails at your own pace.",
    image: "/images/journal-1.jpg",
    intro:
      "The best travel days rarely follow a tight schedule. They leave space for a second pot of Uva tea, an unexpected hillside viewpoint or a conversation that runs a little longer than planned. Slowing down does not mean doing less — it means choosing what matters and letting the rest unfold.",
    sections: [
      {
        heading: "Start with one anchor",
        body: "Pick a single experience you would genuinely love each day, such as a dawn walk above the Nine Arch Bridge, a quiet tea-estate tasting or an unhurried village market visit. Build loosely around it. Once the anchor is in place, the rest of the day can wander.",
      },
      {
        heading: "Walk the in-between footpaths",
        body: "Some of the most memorable corners sit between the famous landmarks. Follow a quiet tea-picker’s footpath, pause when cloud mist drifts across the valley, and linger on a stone bench for ten minutes. Our concierge team is always happy to map the routes guests love most.",
      },
    ],
    ideasHeading: "A few ideas to try",
    ideas: [
      "Leave one afternoon completely unplanned in the garden courtyard",
      "Taste freshly rolled estate tea where it is grown rather than rushing between stops",
      "Return to one favourite ridge viewpoint twice — once at dawn and once at dusk",
      "Come back to your room for a quiet soaking hour before evening dinner",
    ],
    closing:
      "Travel at this pace and the hill country starts to feel less like a checklist and more like a place you truly know.",
  },
  {
    slug: "what-makes-a-hotel-room-feel-like-home",
    category: "Design & Stays",
    date: "October 14, 2026",
    readTime: "4 min read",
    title: "What makes a hotel room feel like home?",
    excerpt:
      "From diffused lighting to tactile linen and warm timber, discover the small design details that make a stay truly restful.",
    image: "/images/journal-2.jpg",
    intro:
      "You notice it within ten seconds of closing the door behind you: whether a room asks you to perform or quietly invites you to exhale. Designing a sanctuary is never about filling a space with statement furniture — it is about removing friction and honouring natural material warmth.",
    sections: [
      {
        heading: "Light that shifts with the day",
        body: "Overhead glare rarely feels restful. Across KANDARA’s 24 rooms, we layer soft woven rattan pendants, warm bedside reading pools and tall linen-draped windows so each hour from cool mountain sunrise to rainy evening feels gently held.",
      },
      {
        heading: "Materials meant to be touched",
        body: "Hand-trowelled lime plaster, unvarnished reclaimed teak, stone-washed moss linen and handmade stoneware mugs age with quiet honesty. When every surface feels genuine beneath your hand, unpacking feels less like checking in and more like arriving home.",
      },
    ],
    ideasHeading: "Details we never overlook",
    ideas: [
      "Intuitive bedside lighting switches right where your hand naturally rests",
      "Real stoneware cups and loose-leaf estate tea ready within reach",
      "Quiet acoustic insulation paired with windows that open fully to mountain air",
      "Generous luggage benches and open wardrobe alcoves so suitcases disappear on day one",
    ],
    closing:
      "Great hospitality begins before anyone speaks — it lives in a room that quietly anticipates how you rest.",
  },
  {
    slug: "a-guide-to-a-more-considered-weekend-away",
    category: "Weekend Escapes",
    date: "September 30, 2026",
    readTime: "5 min read",
    title: "A guide to a more considered weekend away",
    excerpt:
      "Plan a restorative short break in the highlands with less rushing and more time for the quiet moments that matter.",
    image: "/images/journal-3.jpg",
    intro:
      "Two or three nights away can feel remarkably restorative when you resist the urge to pack a week’s itinerary into forty-eight hours. A considered weekend trades checklists for rhythm: good sleep, honest seasonal food, fresh air and unhurried company.",
    sections: [
      {
        heading: "Arrive light and settle early",
        body: "Plan your arrival so you step onto the terrace while afternoon light is still soft across the ferns. Give yourself the first hour to unpack, enjoy a warm herbal infusion and let the road fade before deciding on dinner.",
      },
      {
        heading: "Protect your morning pace",
        body: "The sweetest luxury of a short escape is waking without an alarm. Let breakfast stretch from orchard fruit and warm sourdough into a second cup of coffee overlooking the courtyard — the trails will still be waiting when you are ready.",
      },
    ],
    ideasHeading: "A gentle weekend rhythm",
    ideas: [
      "Friday evening: Courtyard arrival tea, warm cedar bath and candlelit seasonal supper",
      "Saturday morning: Slow breakfast followed by a two-hour ridge walk through the mist",
      "Saturday afternoon: Unplugged reading hour in the library or plunge pool terrace",
      "Sunday morning: Late breakfast on your private terrace before an unhurried departure",
    ],
    closing:
      "When you return home feeling genuinely rested rather than needing a holiday from your holiday, the weekend has done its work.",
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}
