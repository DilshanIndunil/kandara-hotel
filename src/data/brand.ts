export const BRAND = {
  name: "KANDARA",
  tagline: "A stay worth slowing down for",
  city: "Ella, Sri Lanka",
  address: "14 Cloud Ridge Lane, Demodara Heights, Ella 90090, Sri Lanka",
  email: "hello@kandarastays.lk",
  reservationsEmail: "stay@kandarastays.lk",
  phone: "+94 57 222 8410",
  phoneHref: "tel:+94572228410",
  whatsappNumber: "94572228410",
  frontDeskHours: "Daily, 7:00 AM – 11:00 PM",
  mapsUrl: "https://maps.google.com/?q=Ella+Sri+Lanka",
  social: [
    { label: "Instagram — @kandarastays", href: "https://instagram.com/kandarastays", icon: "instagram" },
    { label: "Pinterest — @kandarastays", href: "https://pinterest.com/kandarastays", icon: "pinterest" },
    { label: "Facebook — KANDARA Stays", href: "https://facebook.com/kandarastays", icon: "facebook" },
  ] as const,
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Rooms", href: "/rooms" },
  { label: "The Stay", href: "/accommodation" },
  { label: "Services", href: "/our-services" },
  { label: "About", href: "/about-us" },
  { label: "Our Team", href: "/our-team" },
  { label: "Contact", href: "/contact-us" },
] as const;

export const STATS = [
  { value: 4.9, decimals: 1, suffix: "/5", label: "Guest satisfaction rating", shortLabel: "Guest rating" },
  { value: 10, decimals: 0, suffix: "K+", label: "Guests welcomed", shortLabel: "Guests welcomed" },
  { value: 24, decimals: 0, suffix: "", label: "Thoughtfully designed rooms", shortLabel: "Rooms and suites" },
  { value: 365, decimals: 0, suffix: "", label: "Days of warm hospitality", shortLabel: "Days of guest care" },
] as const;

export const SIGNATURE_EXPERIENCES = [
  {
    number: "01",
    eyebrow: "SPA & WELLNESS",
    title: "A Moment to Unwind",
    stayTitle: "Unwind, reset, feel renewed",
    description:
      "Ease into the day with calming wellness moments, a restorative herbal soak and sunlit spaces made for switching off.",
    stayDescription:
      "Take a pause from the pace of the day. Our highland bathhouse and cedar soaking suites are designed to help you relax, recharge and return to your plans feeling renewed.",
    ctaLabel: "Explore Wellness",
    href: "/accommodation#wellness",
    image: "/images/exp-wellness.jpg",
  },
  {
    number: "02",
    eyebrow: "GARDEN COURTYARD",
    title: "A Garden to Breathe In",
    stayTitle: "A quieter kind of escape",
    description:
      "Find a little stillness among cloud-forest ferns, soft light and peaceful outdoor courtyards made for slow afternoons.",
    stayDescription:
      "Step outside and find a little breathing room. Our terraced botanical courtyard offers a calm setting for a morning Ceylon pour-over, a good book or an unhurried afternoon.",
    ctaLabel: "Discover the Spaces",
    href: "/accommodation#garden",
    image: "/images/exp-garden.jpg",
  },
  {
    number: "03",
    eyebrow: "BREAKFAST",
    title: "Breakfast, Your Way",
    stayTitle: "Mornings made memorable",
    description:
      "Wake up to fresh highland fruit, warm artisanal pastries and Ceylon estate teas served at a pace that suits your morning.",
    stayDescription:
      "Ease into the day with a considered breakfast menu featuring orchard fruit, wood-fired sourdough, Sri Lankan hoppers and estate teas. Enjoy it in our dining room or in your suite.",
    ctaLabel: "View Dining",
    href: "/accommodation#breakfast",
    image: "/images/exp-breakfast.jpg",
  },
  {
    number: "04",
    eyebrow: "DESIGN-LED ROOMS",
    title: "Rooms with Character",
    stayTitle: "Comfort with character",
    description:
      "Natural lime plaster, warm Burmese teak and practical comforts come together in rooms that feel quietly special.",
    stayDescription:
      "Natural materials, soft diffused lighting and handcrafted local timber furnishings create spaces that feel calm, personal and effortless to settle into.",
    ctaLabel: "View Rooms",
    href: "/rooms",
    image: "/images/exp-rooms.jpg",
  },
] as const;

export const EXPERIENCE_HIGHLIGHTS = [
  { label: "Restorative wellness spaces", icon: "flower" },
  { label: "Quiet garden and lounge areas", icon: "sprout" },
  { label: "Breakfast and in-room dining options", icon: "coffee" },
  { label: "Design-led rooms with everyday essentials", icon: "bed" },
] as const;

export const GUEST_STORIES = [
  {
    quote:
      "“A beautifully calm place to return to after a morning walk through the hills. The room felt considered, the team was genuinely kind and every detail made the stay easy.”",
    author: "Amelia R.",
    meta: "Stayed in The Haven Room · October 2026",
  },
  {
    quote:
      "“We loved the quiet botanical atmosphere and thoughtful design. Breakfast overlooking the mist was a highlight, and we already have a reason to come back.”",
    author: "Daniel M.",
    meta: "Stayed in The Garden Terrace · September 2026",
  },
  {
    quote:
      "“A lovely balance of comfort and character. It felt personal from the moment we arrived with warm spiced tea in the courtyard.”",
    author: "Sofia L.",
    meta: "Stayed in The Solace Suite · August 2026",
  },
] as const;

export const ROOM_PAGE_REVIEWS = [
  {
    quote:
      "“The room was beautiful without feeling precious. Natural linen, soft morning light and quiet birdsong — we felt comfortable straight away.”",
    author: "Clara T.",
    meta: "Stayed in The KANDARA Suite · October 2026",
  },
  {
    quote:
      "“A lovely place to slow down. The bed was wonderful and the team made transfers and local walks completely effortless.”",
    author: "Marcus W.",
    meta: "Stayed in The Hillside Studio · July 2026",
  },
] as const;

export const SERVICES_LIST = [
  {
    title: "Wellness & Pool",
    description:
      "Take time to recharge with a refreshing swim in our heated ridge plunge pool or a quiet herbal soak. Towels and guest assistance are available throughout service hours.",
    image: "/images/service-wellness.jpg",
    icon: "waves",
  },
  {
    title: "Lounge & Library",
    description:
      "A relaxed timber-lined shared salon for board games, estate tea tastings, quiet reading or easy conversation between hill-country outings.",
    image: "/images/service-lounge.jpg",
    icon: "sofa",
  },
  {
    title: "Fitness & Movement",
    description:
      "Keep to your rhythm with our sunlit open-air movement pavilion — stocked with cork yoga mats, wooden Pilates bars and room to stretch and reset.",
    image: "/images/service-fitness.jpg",
    icon: "activity",
  },
  {
    title: "Airport & Scenic Transfers",
    description:
      "Make arrival and departure simpler with private chauffeur transfers from Colombo Airport, Kandy or Ella Railway Station arranged directly by our guest team.",
    image: "/images/service-transfers.jpg",
    icon: "car",
  },
  {
    title: "Guest Parking",
    description:
      "Shaded private courtyard parking and driver accommodation options make arriving by car effortless. Let our front desk know before arrival to reserve a bay.",
    image: "/images/service-parking.jpg",
    icon: "parking",
  },
  {
    title: "Family-Friendly Support",
    description:
      "Travelling with little ones? Ask our hosts about connecting residences, handcrafted timber cots, gentle children’s menus and guided easy nature trails.",
    image: "/images/service-family.jpg",
    icon: "users",
  },
] as const;

export const IN_ROOM_COMFORTS = [
  {
    title: "Room Service",
    description:
      "Enjoy a selection of seasonal plates, estate teas and small comforts in the privacy of your room — from a quiet breakfast tray to an unhurried evening supper.",
    ctaLabel: "A little comfort, delivered",
  },
  {
    title: "In-room Refreshments",
    description:
      "Find a curated pantry of single-estate Uva teas, roasted highland coffee, botanical infusions and handmade spiced biscuits ready whenever you pause.",
    ctaLabel: "Your own little pause",
  },
  {
    title: "Stay Connected",
    description:
      "Complimentary high-speed fibre Wi-Fi across every room and garden pavilion lets you stay in touch, plan tomorrow’s trail or work quietly when needed.",
    ctaLabel: "Everything you need, close at hand",
  },
  {
    title: "Concierge",
    description:
      "From sunrise walks to Little Adam’s Peak and scenic train tickets to private tea-factory tastings, our hosts are always happy to shape your days.",
    ctaLabel: "Local knowledge, thoughtful help",
  },
] as const;

export const FAQS = [
  {
    question: "What time is check-in and check-out?",
    answer:
      "Standard check-in is from 3:00 PM and check-out is by 11:00 AM. Please contact our reservations team ahead of arrival if you would like to arrange an alternative time.",
  },
  {
    question: "Can I request early check-in or late check-out?",
    answer:
      "Yes — early check-in and late check-out can be requested in advance and are happily offered subject to room availability. Even if your room is still being prepared, you are welcome to enjoy our courtyard lounge and refreshment bar.",
  },
  {
    question: "Is breakfast included?",
    answer:
      "All direct stays at KANDARA include our daily à la carte highland breakfast, served in the sunlit dining room or delivered to your private terrace between 7:00 AM and 10:30 AM.",
  },
  {
    question: "Is parking available?",
    answer:
      "Complimentary private shaded parking is available on-site for all resident guests, with EV slow-charging and nearby driver rest quarters available upon request.",
  },
  {
    question: "Are children welcome?",
    answer:
      "Warmly welcome. The Family Residence and Garden Terrace comfortably accommodate families, and we are happy to provide timber cots, high chairs and family-friendly meal options.",
  },
  {
    question: "Can you arrange local transfers?",
    answer:
      "Certainly. Our concierge arranges private air-conditioned transfers from Bandaranaike International Airport, Ella Railway Station, Galle and Kandy, as well as daily local tuk-tuk and car excursions.",
  },
] as const;

export const PHILOSOPHY_PILLARS = [
  {
    title: "Thoughtful by design",
    description: "Spaces shaped with natural stone, teak and soft light to feel calm, useful and welcoming.",
  },
  {
    title: "Personal by nature",
    description: "Attentive Sri Lankan hosting that feels warm and human, never stiff or overdone.",
  },
  {
    title: "Connected to place",
    description: "Highland gardens, local growers and quiet trails that root every stay in Ella.",
  },
  {
    title: "Comfort without compromise",
    description: "Quiet acoustics, restorative bedding and everyday essentials considered from the start.",
  },
] as const;
