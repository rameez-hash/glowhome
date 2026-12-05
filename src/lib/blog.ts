export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  keywords: readonly string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  cta?: {
    title: string;
    text: string;
    href: string;
    label: string;
  };
};

export function formatBlogDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  if (!year || !month || !day) return iso;
  return `${day} ${months[month - 1]} ${year}`;
}

export const blogPosts = [
  {
    slug: "how-to-choose-perfect-home-lighting",
    title: "How to Choose the Perfect Lighting for Every Room in Your Home",
    excerpt:
      "Discover the best home lighting ideas for living rooms, bedrooms, kitchens, bathrooms, and dining areas with Glow Home.",
    metaTitle: "How to Choose Perfect Home Lighting | Glow Home",
    metaDescription:
      "Discover home lighting ideas for living rooms, bedrooms, kitchens and dining areas. Practical tips from Glow Home, Karachi.",
    focusKeyword: "Home Lighting Ideas",
    keywords: [
      "Home Lighting Ideas",
      "Perfect Home Lighting",
      "Living Room Lighting",
      "Bedroom Lighting",
      "Kitchen Lighting",
      "Dining Room Lighting",
      "Bathroom Lighting",
      "Lighting Store Pakistan",
    ],
    publishedAt: "2026-10-03",
    updatedAt: "2026-10-03",
    readingMinutes: 8,
    image: "/media/blog-home-lighting-ideas-living-dining.jpg",
    imageAlt:
      "Luxury living and dining room with chandelier, recessed lights, and layered home lighting",
  },
  {
    slug: "smart-home-automation-in-pakistan",
    title: "Smart Home Automation in Pakistan: Benefits, Features & Solutions",
    excerpt:
      "Discover smart home automation in Pakistan, including intelligent lighting, smart switches, automated controls, and modern solutions for luxury homes.",
    metaTitle: "Smart Home Automation in Pakistan | Glow Home",
    metaDescription:
      "Discover smart home automation in Pakistan, including intelligent lighting, smart switches, automated controls, and modern solutions for luxury homes.",
    focusKeyword: "Smart Home Automation in Pakistan",
    keywords: [
      "Smart Home Automation in Pakistan",
      "Smart Lighting Pakistan",
      "Smart Switches",
      "Home Automation Karachi",
      "Automated Lighting Control",
      "Smart Home Solutions Pakistan",
      "Intelligent Lighting",
    ],
    publishedAt: "2026-10-10",
    updatedAt: "2026-10-10",
    readingMinutes: 7,
    image: "/media/blog-smart-home-automation-pakistan.jpg",
    imageAlt:
      "Smart home app controlling living room lighting and scenes in a luxury Pakistani residence",
  },
  {
    slug: "best-led-lights-in-pakistan",
    title: "Best LED Lights in Pakistan: Types, Buying Guide & Room Ideas",
    excerpt:
      "Discover the best LED lights in Pakistan for homes and interiors, including downlights, ceiling lights, LED strips, spotlights, and practical buying tips from Glow Home.",
    metaTitle: "Best LED Lights in Pakistan | Glow Home",
    metaDescription:
      "Find the best LED lights in Pakistan for living rooms, bedrooms, kitchens and offices. Compare LED types, color temperature tips and buy quality lighting at Glow Home.",
    focusKeyword: "Best LED Lights in Pakistan",
    keywords: [
      "Best LED Lights in Pakistan",
      "Pakistan best LED Lights",
      "FIAM LED Lights",
      "FIAM Lighting Pakistan",
      "LED Lights Pakistan",
      "LED Lights Price in Pakistan",
      "Buy LED Lights Pakistan",
      "Buy LED lights online Pakistan",
      "LED lights online Pakistan",
      "LED lights Karachi",
      "LED lights shop Karachi",
      "LED lights price in Karachi",
      "Best price LED lights Pakistan",
      "Premium LED lights Pakistan",
      "Energy efficient LED lights Pakistan",
      "LED Ceiling Lights",
      "LED Downlights",
      "LED Strip Lights",
      "LED Lighting Store Pakistan",
    ],
    publishedAt: "2026-10-17",
    updatedAt: "2026-10-17",
    readingMinutes: 8,
    image: "/media/blog-best-led-lights-pakistan.jpg",
    imageAlt:
      "Luxury modern villa in Pakistan at night with warm white exterior LED strip lighting and recessed entrance spotlights",
  },
  {
    slug: "how-to-choose-right-chandelier-size",
    title: "How to Choose the Right Chandelier Size for Your Living Room",
    excerpt:
      "Learn how to choose the perfect chandelier size for your living room with tips on diameter, ceiling height, placement, and luxury lighting design.",
    metaTitle: "How to Choose the Right Chandelier Size | Glow Home",
    metaDescription:
      "Learn how to choose the perfect chandelier size for your living room with tips on diameter, ceiling height, placement, and luxury lighting design.",
    focusKeyword: "Chandelier Size for Living Room",
    keywords: [
      "Chandelier Size for Living Room",
      "How to Choose Chandelier Size",
      "Living Room Chandelier",
      "Chandelier Diameter Guide",
      "Ceiling Height Chandelier",
      "Crystal Chandelier Living Room",
      "Modern LED Chandeliers",
      "Buy Chandeliers Pakistan",
    ],
    publishedAt: "2026-10-24",
    updatedAt: "2026-10-24",
    readingMinutes: 7,
    image: "/media/blog-chandelier-size-living-room.jpg",
    imageAlt:
      "Large luxury crystal chandelier over a modern cream living room sofa with high ceilings and floor-to-ceiling windows",
  },
  {
    slug: "smart-switches-vs-traditional-switches",
    title: "Smart Switches vs Traditional Switches: What's the Difference?",
    excerpt:
      "Compare smart switches and traditional switches, including features, convenience, energy efficiency, installation, and benefits for modern homes in Pakistan.",
    metaTitle: "Smart Switches vs Traditional Switches | Glow Home",
    metaDescription:
      "Compare smart switches and traditional switches, including features, convenience, energy efficiency, installation, and benefits for modern homes in Pakistan.",
    focusKeyword: "Smart Switches vs Traditional Switches",
    keywords: [
      "Smart Switches vs Traditional Switches",
      "Smart Switches Pakistan",
      "Traditional Light Switches",
      "Smart Home Switches",
      "Touch Panel Switches",
      "Home Automation Switches",
      "Smart Lighting Control Pakistan",
    ],
    publishedAt: "2026-10-31",
    updatedAt: "2026-10-31",
    readingMinutes: 8,
    image: "/media/blog-smart-switches-vs-traditional.jpg",
    imageAlt:
      "Smart switches vs traditional switches: touch panel with phone app on the left and manual rocker switch on the right",
  },
  {
    slug: "best-led-lights-for-homes-in-pakistan",
    title: "Best LED Lights for Homes in Pakistan",
    excerpt:
      "A practical guide to the best LED lights for Pakistani homes: warm white downlights, ceiling lights, strips, and how to choose fixtures that stay comfortable after sunset.",
    metaTitle: "Best LED Lights for Homes in Pakistan | Glow Home",
    metaDescription:
      "Choose the best LED lights for homes in Pakistan. Compare ceiling lights, downlights, strips and color temperature for living rooms, bedrooms and kitchens.",
    focusKeyword: "Best LED lights for homes in Pakistan",
    keywords: [
      "Best LED lights for homes in Pakistan",
      "LED lights for home Pakistan",
      "Home LED lighting Karachi",
      "Warm white LED lights",
      "LED ceiling lights for homes",
    ],
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-03",
    readingMinutes: 7,
    image: "/media/blog-best-led-lights-for-homes.jpg",
    imageAlt:
      "Warm LED ceiling lights and cove glow in a modern home living room at night",
    cta: {
      title: "Choose LED lights for your home",
      text: "Visit Glow Home in DHA Phase 8 or Clifton, or tell us about your rooms and we will shortlist fixtures.",
      href: "/products",
      label: "Browse lighting",
    },
  },
  {
    slug: "how-to-choose-lighting-for-your-home",
    title: "How to Choose Lighting for Your Home",
    excerpt:
      "A simple way to plan home lighting: start with the room's job, then layer ambient, task and accent light before you pick finishes.",
    metaTitle: "How to Choose Lighting for Your Home | Glow Home",
    metaDescription:
      "Learn how to choose lighting for your home. Plan layers, color temperature and fixture scale for Pakistani houses, apartments and renovations.",
    focusKeyword: "How to choose lighting for your home",
    keywords: [
      "How to choose lighting for your home",
      "Home lighting plan",
      "Lighting layers",
      "Color temperature for homes",
      "Lighting consultation Karachi",
    ],
    publishedAt: "2026-11-06",
    updatedAt: "2026-11-06",
    readingMinutes: 8,
    image: "/media/blog-how-to-choose-home-lighting.jpg",
    imageAlt:
      "Open-plan home at night with ceiling lights, a floor lamp and wall sconces together",
    cta: {
      title: "Need a lighting plan?",
      text: "Share your floor plan with Glow Home and we will help you choose fixtures room by room.",
      href: "/contact",
      label: "Book a consultation",
    },
  },
  {
    slug: "best-lights-for-living-room",
    title: "Best Lights for Living Room",
    excerpt:
      "The best living room lights mix a calm ceiling layer with a statement piece, wall light and a lamp, so the room works for guests and quiet evenings.",
    metaTitle: "Best Lights for Living Room | Glow Home",
    metaDescription:
      "Find the best lights for a living room: chandeliers, downlights, wall lights, floor lamps and track lighting for Pakistani homes.",
    focusKeyword: "Best lights for living room",
    keywords: [
      "Best lights for living room",
      "Living room lighting ideas",
      "Living room chandelier",
      "Living room downlights",
      "Living room floor lamp",
    ],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingMinutes: 7,
    image: "/media/blog-best-living-room-lights.jpg",
    imageAlt:
      "Living room with a chandelier, recessed lights, a floor lamp and wall sconces",
    cta: {
      title: "Light the living room properly",
      text: "Compare chandeliers, track lights, wall lights and lamps in the Glow Home showroom.",
      href: "/products",
      label: "See living room lights",
    },
  },
  {
    slug: "best-bedroom-lighting-ideas",
    title: "Best Bedroom Lighting Ideas",
    excerpt:
      "Bedroom lighting ideas that stay soft at night: warm ceiling light, bedside lamps, wall sconces and a hidden cove so the room never feels harsh.",
    metaTitle: "Best Bedroom Lighting Ideas | Glow Home",
    metaDescription:
      "Bedroom lighting ideas for Pakistani homes. Use warm ceiling lights, bedside lamps, sconces and LED coves for a calm night routine.",
    focusKeyword: "Best bedroom lighting ideas",
    keywords: [
      "Best bedroom lighting ideas",
      "Bedroom ceiling lights",
      "Bedside lamps",
      "Bedroom wall lights",
      "Warm bedroom lighting",
    ],
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-13",
    readingMinutes: 7,
    image: "/media/blog-bedroom-lighting-ideas.jpg",
    imageAlt:
      "Bedroom with warm ceiling light, bedside lamps and a soft cove above the headboard",
    cta: {
      title: "Plan a calmer bedroom",
      text: "Browse bedside lamps, ceiling lights and wall lights, or ask Glow Home which combination fits your room.",
      href: "/products/table-lamps",
      label: "Browse table lamps",
    },
  },
  {
    slug: "modern-kitchen-lighting-ideas",
    title: "Modern Kitchen Lighting Ideas",
    excerpt:
      "Modern kitchen lighting ideas for islands, counters and dining nooks: pendants, under-cabinet strips and focused ceiling light that still looks warm.",
    metaTitle: "Modern Kitchen Lighting Ideas | Glow Home",
    metaDescription:
      "Modern kitchen lighting ideas for homes in Pakistan. Pendant lights, LED strips and ceiling spots for islands, counters and open kitchens.",
    focusKeyword: "Modern kitchen lighting ideas",
    keywords: [
      "Modern kitchen lighting ideas",
      "Kitchen pendant lights",
      "Kitchen island lighting",
      "Under cabinet LED lights",
      "Kitchen ceiling lights",
    ],
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readingMinutes: 7,
    image: "/media/blog-modern-kitchen-lighting.jpg",
    imageAlt:
      "Modern kitchen with glass pendants over the island and an under-cabinet LED strip",
    cta: {
      title: "Light the kitchen island",
      text: "See pendant lights and linear lighting that work over counters and islands.",
      href: "/products/pendant-lights",
      label: "Browse pendant lights",
    },
  },
  {
    slug: "best-chandeliers-for-living-rooms",
    title: "Best Chandeliers for Living Rooms",
    excerpt:
      "How to pick the best chandelier for a living room: scale, ceiling height, crystal or modern LED, and where it should hang so the room stays balanced.",
    metaTitle: "Best Chandeliers for Living Rooms | Glow Home",
    metaDescription:
      "Choose the best chandeliers for living rooms. Compare crystal and modern LED designs, size and hanging height with Glow Home in Karachi.",
    focusKeyword: "Best chandeliers for living rooms",
    keywords: [
      "Best chandeliers for living rooms",
      "Living room chandeliers Pakistan",
      "Crystal chandelier",
      "Modern LED chandelier",
      "Chandelier shop Karachi",
    ],
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingMinutes: 7,
    image: "/media/blog-best-chandeliers-living-room.jpg",
    imageAlt:
      "Crystal chandelier centered over a formal living room seating area",
    cta: {
      title: "Find a living room chandelier",
      text: "See crystal and modern chandeliers at Glow Home and check the scale against your ceiling.",
      href: "/products/chandeliers",
      label: "Browse chandeliers",
    },
  },
  {
    slug: "how-to-choose-ceiling-lights",
    title: "How to Choose Ceiling Lights",
    excerpt:
      "How to choose ceiling lights for false ceilings and solid slabs: flush mounts, recessed lights, beam spread and the right warm white tone.",
    metaTitle: "How to Choose Ceiling Lights | Glow Home",
    metaDescription:
      "How to choose ceiling lights for bedrooms, living rooms and corridors. Flush, recessed and LED options explained for homes in Pakistan.",
    focusKeyword: "How to choose ceiling lights",
    keywords: [
      "How to choose ceiling lights",
      "Ceiling lights Karachi",
      "LED ceiling lights",
      "False ceiling lights",
      "Flush mount ceiling lights",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readingMinutes: 7,
    image: "/media/blog-how-to-choose-ceiling-lights.jpg",
    imageAlt:
      "Flush mount ceiling light with recessed spots in a refined living room",
    cta: {
      title: "Compare ceiling lights",
      text: "Glow Home can match flush, semi-flush and recessed ceiling lights to your ceiling depth.",
      href: "/products/ceiling-lights",
      label: "Browse ceiling lights",
    },
  },
  {
    slug: "led-strip-lighting-ideas-for-homes",
    title: "LED Strip Lighting Ideas for Homes",
    excerpt:
      "LED strip lighting ideas that look finished: ceiling coves, wardrobes, shelves, stairs and bedrooms, with profiles so the dots stay hidden.",
    metaTitle: "LED Strip Lighting Ideas for Homes | Glow Home",
    metaDescription:
      "LED strip lighting ideas for homes in Pakistan. Cove, wardrobe, stair and bedroom strips with aluminium profiles from Glow Home.",
    focusKeyword: "LED strip lighting ideas for homes",
    keywords: [
      "LED strip lighting ideas for homes",
      "LED strip lights Karachi",
      "COB LED strip",
      "Ceiling cove lighting",
      "Bedroom LED strip lights",
    ],
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readingMinutes: 7,
    image: "/media/blog-led-strip-lighting-ideas.jpg",
    imageAlt:
      "Continuous warm LED cove and niche lighting in a luxury living room",
    cta: {
      title: "Plan strip lighting",
      text: "Ask Glow Home about COB strips, profiles and drivers for coves, wardrobes and stairs.",
      href: "/products/led-strips",
      label: "Browse LED strips",
    },
  },
  {
    slug: "magnetic-track-lighting-guide",
    title: "Magnetic Track Lighting Guide",
    excerpt:
      "A magnetic track lighting guide for homes: how the track works, where to run it, and which spot and pendant modules suit living rooms and kitchens.",
    metaTitle: "Magnetic Track Lighting Guide | Glow Home",
    metaDescription:
      "Magnetic track lighting guide for Pakistani homes. Learn how magnetic tracks, spots and pendants work in living rooms and kitchens.",
    focusKeyword: "Magnetic track lighting guide",
    keywords: [
      "Magnetic track lighting guide",
      "Magnetic track lights Karachi",
      "Track lighting for homes",
      "Magnetic spotlights",
      "Linear track lights",
    ],
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    readingMinutes: 8,
    image: "/media/blog-magnetic-track-lighting.jpg",
    imageAlt:
      "Slim black magnetic track lights aimed across a modern living room",
    cta: {
      title: "See magnetic track lighting",
      text: "Glow Home showrooms have magnetic tracks, spots and pendants you can plan on your ceiling layout.",
      href: "/products/track-lighting",
      label: "Browse track lighting",
    },
  },
  {
    slug: "difference-between-cob-and-smd-led-lights",
    title: "Difference Between COB and SMD LED Lights",
    excerpt:
      "COB and SMD LED lights look similar in a catalogue and different on a ceiling. Here is how to choose for downlights, strips and living rooms.",
    metaTitle: "Difference Between COB and SMD LED Lights | Glow Home",
    metaDescription:
      "Understand the difference between COB and SMD LED lights for downlights and strips, and which one suits home lighting in Pakistan.",
    focusKeyword: "Difference between COB and SMD LED lights",
    keywords: [
      "Difference between COB and SMD LED lights",
      "COB vs SMD",
      "COB downlights",
      "SMD LED strip",
      "COB LED strip lights",
    ],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    image: "/media/blog-cob-vs-smd-led.jpg",
    imageAlt:
      "Smooth continuous COB LED line beside a dotted SMD LED strip on a dark ceiling",
    cta: {
      title: "Not sure which LED to use?",
      text: "Bring your ceiling detail to Glow Home and we will show COB and SMD options side by side.",
      href: "/products/downlights",
      label: "Browse downlights",
    },
  },
] as const satisfies readonly BlogPost[];

export type BlogSlug = (typeof blogPosts)[number]["slug"];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
