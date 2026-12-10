export interface RoomItem {
  slug: string;
  name: string;
  price: number;
  priceLabel: string;
  guests: string;
  bed: string;
  size: string;
  specsLine: string;
  shortDescription: string;
  leadIntro: string;
  fullDescription: string;
  image: string;
  gallery: [string, string, string];
  amenities: string[];
  featured?: boolean;
  spotlight?: boolean;
}

export const ROOMS: RoomItem[] = [
  {
    slug: "the-haven-room",
    name: "The Haven Room",
    price: 165,
    priceLabel: "From $165 / night",
    guests: "2 guests",
    bed: "1 queen bed",
    size: "22 m²",
    specsLine: "2 guests • 1 queen bed • 22 m²",
    shortDescription:
      "A peaceful retreat with warm natural finishes, a comfortable queen bed and a calm, uncluttered feel.",
    leadIntro:
      "A calm, beautifully balanced room with soft organic textures, considered lighting and everything you need to settle in.",
    fullDescription:
      "Natural lime-washed walls, warm lighting and handcrafted teak furnishings create a space that feels calm, personal and easy to settle into. Whether you are here for a highland weekend or a longer escape, the room is set up so you can unpack, unwind and make it your own.",
    image: "/images/room-haven.jpg",
    gallery: ["/images/room-haven.jpg", "/images/exp-rooms.jpg", "/images/hero-room-left.jpg"],
    amenities: [
      "Sleeps 2 with 1 plush queen bed",
      "22 m² of thoughtfully planned space",
      "Complimentary high-speed fibre Wi-Fi",
      "Curated in-room Uva tea and refreshment pantry",
      "Rain shower, organic cotton robes and botanical bath products",
      "Daily breakfast and in-room dining available on request",
    ],
    featured: true,
  },
  {
    slug: "the-solace-suite",
    name: "The Solace Suite",
    price: 215,
    priceLabel: "From $215 / night",
    guests: "2 guests",
    bed: "1 king bed",
    size: "34 m²",
    specsLine: "2 guests • 1 king bed • 34 m²",
    shortDescription:
      "A generous suite with a separate sitting area, soft lighting and room to slow down between plans.",
    leadIntro:
      "An unhurried sanctuary draped in moss-toned linen with a sunlit reading alcove and misty hill views.",
    fullDescription:
      "Designed for guests who love unhurried mornings, The Solace Suite pairs a generous sleeping area with a quiet sitting lounge framed by tall timber windows. Soft botanical textiles, artisanal ceramics and a deep rain shower turn every return from the hills into a ritual.",
    image: "/images/room-solace.jpg",
    gallery: ["/images/room-solace.jpg", "/images/hero-linen.jpg", "/images/exp-wellness.jpg"],
    amenities: [
      "Sleeps 2 with 1 handcrafted king bed",
      "34 m² including separate lounge corner",
      "Complimentary high-speed fibre Wi-Fi",
      "Single-estate pour-over coffee & tea bar",
      "Walk-in limestone rain shower and cedar soaking stool",
      "Private morning breakfast service on request",
    ],
    featured: true,
  },
  {
    slug: "the-garden-terrace",
    name: "The Garden Terrace",
    price: 235,
    priceLabel: "From $235 / night",
    guests: "2 guests",
    bed: "1 king bed",
    size: "30 m²",
    specsLine: "2 guests • 1 king bed • 30 m²",
    shortDescription:
      "A light-filled room opening onto a private terrace, ideal for quiet mornings and fresh-air evenings.",
    leadIntro:
      "Wide folding teak doors connect your airy bedroom directly to a private pergola terrace woven with greenery.",
    fullDescription:
      "Set along the quieter southern garden wing, The Garden Terrace brings the hillside right to your doorstep. Wake to birdsong over coffee beneath dappled vines, spend an afternoon reading in the breeze, and return inside to warm linen and natural stone.",
    image: "/images/room-terrace.jpg",
    gallery: ["/images/room-terrace.jpg", "/images/exp-garden.jpg", "/images/dining-2.jpg"],
    amenities: [
      "Sleeps 2 with 1 king bed and private garden terrace",
      "30 m² interior plus 12 m² shaded dining veranda",
      "Complimentary high-speed fibre Wi-Fi",
      "Curated highland tea and botanical minibar",
      "Indoor-outdoor shower feel with warm limestone finishes",
      "Terrace breakfast and twilight aperitif service",
    ],
    featured: true,
  },
  {
    slug: "the-hillside-studio",
    name: "The Hillside Studio",
    price: 180,
    priceLabel: "From $180 / night",
    guests: "2 guests",
    bed: "1 queen bed",
    size: "24 m²",
    specsLine: "2 guests • 1 queen bed • 24 m²",
    shortDescription:
      "A smart, comfortable space for shorter stays, with a flexible work corner and everything close at hand.",
    leadIntro:
      "Clean architectural proportions, a sunlit timber writing desk and calm highland light tailored for solo travellers or couples.",
    fullDescription:
      "Whether you are passing through Ella on a scenic rail journey or blending remote work with fresh mountain air, The Hillside Studio offers thoughtful clarity: an ergonomic writing desk by the window, quiet acoustics and restorative bedding.",
    image: "/images/room-studio.jpg",
    gallery: ["/images/room-studio.jpg", "/images/hero-room-left.jpg", "/images/hero-shower.jpg"],
    amenities: [
      "Sleeps 2 with 1 queen bed",
      "24 m² with dedicated sunlit writing desk",
      "High-speed fibre Wi-Fi & bedside USB-C power",
      "Complimentary artisanal coffee and estate teas",
      "Limestone rain shower and herbal bath essentials",
      "Express laundry and early trail breakfast box",
    ],
  },
  {
    slug: "the-kandara-suite",
    name: "The KANDARA Suite",
    price: 285,
    priceLabel: "From $285 / night",
    guests: "3 guests",
    bed: "1 king bed",
    size: "42 m²",
    specsLine: "3 guests • 1 king bed • 42 m²",
    shortDescription:
      "Our signature stay, pairing generous proportions with curated details and a separate lounge area.",
    leadIntro:
      "A little more space, a little more privacy and all the thoughtful comforts that make a highland stay truly memorable.",
    fullDescription:
      "Perched on the highest ridge corner of the sanctuary, The KANDARA Suite opens onto sweeping views of tea-clad valleys. Settle into the generous timber lounge, soak in a deep botanical tub at dusk and enjoy a suite designed for unhurried days.",
    image: "/images/room-signature.jpg",
    gallery: ["/images/room-signature.jpg", "/images/exp-wellness.jpg", "/images/about-lobby.jpg"],
    amenities: [
      "Sleeps up to 3 with 1 king bed + custom daybed",
      "42 m² corner sanctuary with separate living salon",
      "Freestanding soaking tub and double limestone vanity",
      "Curated vinyl listening corner & hill-country library",
      "Complimentary welcome botanical infusion & seasonal fruit",
      "Priority concierge & late check-out on request",
    ],
    spotlight: true,
  },
  {
    slug: "the-family-residence",
    name: "The Family Residence",
    price: 310,
    priceLabel: "From $310 / night",
    guests: "4 guests",
    bed: "1 king + sofa bed",
    size: "48 m²",
    specsLine: "4 guests • 1 king + sofa bed • 48 m²",
    shortDescription:
      "A relaxed option for travelling together, with extra space, flexible sleeping arrangements and thoughtful storage.",
    leadIntro:
      "Two generous zones designed for families or close friends sharing slow highland mornings without ever feeling crowded.",
    fullDescription:
      "Built for effortless togetherness, The Family Residence combines a serene primary king bedroom with an adaptable living lounge that converts smoothly into a restful second sleeping space, alongside ample wardrobe space and garden access.",
    image: "/images/room-family.jpg",
    gallery: ["/images/room-family.jpg", "/images/room-terrace.jpg", "/images/service-family.jpg"],
    amenities: [
      "Sleeps 4 with 1 king bed + plush convertible sofa bed",
      "48 m² layout with generous storage and lounge table",
      "Garden terrace access and child-friendly finishes",
      "Complimentary timber cot and board game chest on request",
      "Spacious bathroom with rain shower and deep tub",
      "Family breakfast table service included daily",
    ],
  },
];

export function getRoomBySlug(slug: string): RoomItem | undefined {
  return ROOMS.find((room) => room.slug === slug);
}
