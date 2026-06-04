/**
 * Single source of truth for editable site content.
 *
 * Case studies are placeholders — swap copy and the `/public/work` imagery for
 * real projects. Image dimensions below match the generated SVG placeholders so
 * next/image reserves the correct aspect ratio (no layout shift).
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Outcome = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  /** Short discipline label shown on cards, e.g. "Brand Identity". */
  category: string;
  /** Services applied, listed in the case-study meta. */
  disciplines: string[];
  /** One evocative line — the headline on cards and the detail hero. */
  tagline: string;
  /** 1–2 sentence summary for cards, listings and SEO descriptions. */
  excerpt: string;
  /** Paired visuals for the Landor-style showcase. */
  cover: {
    landscape: ProjectImage;
    portrait: ProjectImage;
  };
  /** Wide hero used on the case-study detail page. */
  hero: ProjectImage;
  challenge: string;
  approach: string;
  result: string;
  outcomes: Outcome[];
  gallery: ProjectImage[];
  /** Surface on the homepage "Selected work" section. */
  featured?: boolean;
};

export type Service = {
  id: string;
  /** Display index, e.g. "01". */
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
};

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Client = {
  name: string;
  sector: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: ProjectImage;
};

export type ValueItem = {
  title: string;
  body: string;
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Studio", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* -------------------------------------------------------------------------- */
/*  Projects / Case studies                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    slug: "lumen",
    title: "Lumen",
    client: "Lumen Energy",
    year: 2025,
    category: "Brand Identity",
    disciplines: ["Brand Strategy", "Identity", "Art Direction", "Web"],
    tagline: "Clean power, made legible.",
    excerpt:
      "A naming and identity system for a residential solar company built to feel as effortless as the energy it delivers.",
    cover: {
      landscape: {
        src: "/work/lumen-landscape.svg",
        alt: "Lumen brand identity applied across a warm editorial layout",
        width: 1600,
        height: 1000,
      },
      portrait: {
        src: "/work/lumen-portrait.svg",
        alt: "Lumen logotype on a vertical brand poster",
        width: 1080,
        height: 1350,
      },
    },
    hero: {
      src: "/work/lumen-hero.svg",
      alt: "Lumen identity hero composition",
      width: 2000,
      height: 1120,
    },
    challenge:
      "Residential solar is sold on spreadsheets and fear of the grid. Lumen wanted to lead with optimism instead — but arrived with a generic name, a literal sun-ray logo, and no story that a homeowner could repeat to a neighbour.",
    approach:
      "We rebuilt the brand from the proposition out: power you can finally understand. A warm, confident logotype, a daylight-driven palette, and a plain-spoken voice replaced the engineering jargon. Every touchpoint — from the install-day kit to the app — was designed to make the invisible feel obvious.",
    result:
      "Lumen launched into three new states with a brand that scales from a yard sign to a Super Bowl spot. The system gave the sales team a story and the product team a kit of parts that grows without us.",
    outcomes: [
      { value: "2.4×", label: "Quote-to-install conversion" },
      { value: "41%", label: "Lift in unaided recall" },
      { value: "3", label: "New markets at launch" },
    ],
    gallery: [
      {
        src: "/work/lumen-gallery-1.svg",
        alt: "Lumen logotype and colour system",
        width: 1600,
        height: 1000,
      },
      {
        src: "/work/lumen-gallery-2.svg",
        alt: "Lumen mobile app screens",
        width: 1080,
        height: 1350,
      },
      {
        src: "/work/lumen-gallery-3.svg",
        alt: "Lumen out-of-home campaign poster",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
  {
    slug: "marrow",
    title: "Marrow & Co.",
    client: "Marrow Hospitality Group",
    year: 2024,
    category: "Brand & Campaign",
    disciplines: ["Naming", "Identity", "Editorial", "Campaign"],
    tagline: "A restaurant group with nothing to hide.",
    excerpt:
      "Identity and launch campaign for a chef-led hospitality group built on whole-animal, whole-harvest cooking.",
    cover: {
      landscape: {
        src: "/work/marrow-landscape.svg",
        alt: "Marrow & Co. menu and identity laid across a table",
        width: 1600,
        height: 1000,
      },
      portrait: {
        src: "/work/marrow-portrait.svg",
        alt: "Marrow & Co. signage on a restaurant facade",
        width: 1080,
        height: 1350,
      },
    },
    hero: {
      src: "/work/marrow-hero.svg",
      alt: "Marrow & Co. identity hero composition",
      width: 2000,
      height: 1120,
    },
    challenge:
      "Four beloved restaurants, one invisible parent. Marrow's venues each had a following, but the group had no shared identity to attract talent, investors, or a fifth location.",
    approach:
      "We named and built the house brand to sit quietly behind the venues — a confident wordmark, a butcher-paper palette, and an editorial voice that treats provenance as a story, not a sticker. Then we launched it with a print-led campaign that ran where their guests actually read.",
    result:
      "Marrow & Co. now hires, raises, and expands under one name. The launch issue sold out its print run and the group opened two venues in the following year.",
    outcomes: [
      { value: "2", label: "New venues in 12 months" },
      { value: "100%", label: "Launch print run sold" },
      { value: "5k", label: "Waitlist sign-ups" },
    ],
    gallery: [
      {
        src: "/work/marrow-gallery-1.svg",
        alt: "Marrow & Co. menu spreads",
        width: 1600,
        height: 1000,
      },
      {
        src: "/work/marrow-gallery-2.svg",
        alt: "Marrow & Co. packaging and matchbooks",
        width: 1080,
        height: 1350,
      },
      {
        src: "/work/marrow-gallery-3.svg",
        alt: "Marrow & Co. exterior signage at dusk",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
  {
    slug: "tidal",
    title: "Tidal",
    client: "Tidal Ocean Trust",
    year: 2024,
    category: "Brand Strategy",
    disciplines: ["Strategy", "Identity", "Motion", "Web"],
    tagline: "Conservation that refuses to whisper.",
    excerpt:
      "A rebrand for an ocean-conservation nonprofit, trading guilt-led messaging for momentum the public could join.",
    cover: {
      landscape: {
        src: "/work/tidal-landscape.svg",
        alt: "Tidal campaign visuals across a wide editorial spread",
        width: 1600,
        height: 1000,
      },
      portrait: {
        src: "/work/tidal-portrait.svg",
        alt: "Tidal donation poster in portrait format",
        width: 1080,
        height: 1350,
      },
    },
    hero: {
      src: "/work/tidal-hero.svg",
      alt: "Tidal identity hero composition",
      width: 2000,
      height: 1120,
    },
    challenge:
      "Tidal did serious science but sounded like every other ocean charity — blue gradients, sad whales, and a donate button no one pressed. Donations had been flat for three years.",
    approach:
      "We repositioned Tidal around progress, not penance. A buoyant identity, a kinetic data-driven motion system, and a campaign that showed the wins — reefs recovering, coastlines reopening — gave supporters something to rally behind instead of grieve.",
    result:
      "The rebrand reframed the cause as a movement with momentum. Recurring giving climbed and a younger cohort of supporters joined for the first time.",
    outcomes: [
      { value: "63%", label: "Growth in recurring gifts" },
      { value: "2.1M", label: "Campaign video views" },
      { value: "18k", label: "First-time donors" },
    ],
    gallery: [
      {
        src: "/work/tidal-gallery-1.svg",
        alt: "Tidal data-visualisation motion frames",
        width: 1600,
        height: 1000,
      },
      {
        src: "/work/tidal-gallery-2.svg",
        alt: "Tidal supporter poster",
        width: 1080,
        height: 1350,
      },
      {
        src: "/work/tidal-gallery-3.svg",
        alt: "Tidal website on mobile",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
  {
    slug: "meridian",
    title: "Meridian",
    client: "Meridian Travel",
    year: 2023,
    category: "Identity & Web",
    disciplines: ["Identity", "Art Direction", "Web", "Editorial"],
    tagline: "Slow travel, sharply told.",
    excerpt:
      "Identity and digital experience for a members' travel club built around fewer, deeper journeys.",
    cover: {
      landscape: {
        src: "/work/meridian-landscape.svg",
        alt: "Meridian travel brand across a wide layout",
        width: 1600,
        height: 1000,
      },
      portrait: {
        src: "/work/meridian-portrait.svg",
        alt: "Meridian membership brochure cover",
        width: 1080,
        height: 1350,
      },
    },
    hero: {
      src: "/work/meridian-hero.svg",
      alt: "Meridian identity hero composition",
      width: 2000,
      height: 1120,
    },
    challenge:
      "Meridian sold rare, considered trips but looked like a discount aggregator. The brand undercut the price point and the promise.",
    approach:
      "We gave Meridian the restraint its trips deserved: a typographic identity, a muted travel-worn palette, and a booking experience that feels like reading a good itinerary rather than filling a cart.",
    result:
      "Meridian moved upmarket without losing warmth. Average trip value rose and membership renewals followed.",
    outcomes: [
      { value: "34%", label: "Higher average trip value" },
      { value: "88%", label: "Member renewal rate" },
      { value: "4.9", label: "Member satisfaction" },
    ],
    gallery: [
      {
        src: "/work/meridian-gallery-1.svg",
        alt: "Meridian itinerary editorial layout",
        width: 1600,
        height: 1000,
      },
      {
        src: "/work/meridian-gallery-2.svg",
        alt: "Meridian membership card",
        width: 1080,
        height: 1350,
      },
      {
        src: "/work/meridian-gallery-3.svg",
        alt: "Meridian booking flow on desktop",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
  {
    slug: "cobalt",
    title: "Cobalt",
    client: "Cobalt Pay",
    year: 2023,
    category: "Brand & Product",
    disciplines: ["Strategy", "Identity", "Product", "Marketing"],
    tagline: "Money that behaves.",
    excerpt:
      "A brand and product language for a business banking platform that wanted to feel calm, not clever.",
    cover: {
      landscape: {
        src: "/work/cobalt-landscape.svg",
        alt: "Cobalt fintech brand across a wide editorial layout",
        width: 1600,
        height: 1000,
      },
      portrait: {
        src: "/work/cobalt-portrait.svg",
        alt: "Cobalt card and app in portrait composition",
        width: 1080,
        height: 1350,
      },
    },
    hero: {
      src: "/work/cobalt-hero.svg",
      alt: "Cobalt identity hero composition",
      width: 2000,
      height: 1120,
    },
    challenge:
      "Cobalt's product was genuinely calm to use, but its brand shouted in the same neon dialect as every other fintech. Trust was the whole proposition and the brand wasn't carrying it.",
    approach:
      "We built a deliberately quiet system — a steady logotype, generous space, and a restrained palette with a single signal colour. The product language and the marketing finally spoke the same sentence.",
    result:
      "Cobalt's brand now signals the thing the product delivers: control. The rebrand supported a funding round and a move into two new segments.",
    outcomes: [
      { value: "2.7×", label: "Activation rate" },
      { value: "31%", label: "Lower support volume" },
      { value: "$22M", label: "Series B raised" },
    ],
    gallery: [
      {
        src: "/work/cobalt-gallery-1.svg",
        alt: "Cobalt product UI components",
        width: 1600,
        height: 1000,
      },
      {
        src: "/work/cobalt-gallery-2.svg",
        alt: "Cobalt corporate card",
        width: 1080,
        height: 1350,
      },
      {
        src: "/work/cobalt-gallery-3.svg",
        alt: "Cobalt brand guidelines spread",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export const services: Service[] = [
  {
    id: "strategy",
    index: "01",
    title: "Strategy",
    summary:
      "We find the truest thing a brand can say, then make it impossible to ignore. Positioning, naming and narrative that give every later decision a reason.",
    capabilities: [
      "Brand positioning",
      "Naming & messaging",
      "Audience & market research",
      "Narrative & tone of voice",
    ],
  },
  {
    id: "branding",
    index: "02",
    title: "Branding",
    summary:
      "Identity systems built to last and to flex — typography, colour, motion and art direction that look like no one else and work everywhere.",
    capabilities: [
      "Visual identity",
      "Logo & typography",
      "Motion & sound",
      "Brand guidelines",
    ],
  },
  {
    id: "marketing",
    index: "03",
    title: "Marketing",
    summary:
      "Campaigns and digital experiences that earn attention and convert it. We turn the brand into momentum — and measure what it moves.",
    capabilities: [
      "Campaign concepts",
      "Web & digital product",
      "Content & social",
      "Performance & growth",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Stats                                                                     */
/* -------------------------------------------------------------------------- */

export const stats: Stat[] = [
  { value: 14, label: "Years in practice" },
  { value: 60, suffix: "+", label: "Brands shaped" },
  { value: 9, label: "Industries served" },
  { value: 28, label: "Awards & honours" },
];

/* -------------------------------------------------------------------------- */
/*  Clients (marquee)                                                         */
/* -------------------------------------------------------------------------- */

export const clients: Client[] = [
  { name: "Lumen", sector: "Energy" },
  { name: "Marrow & Co.", sector: "Hospitality" },
  { name: "Tidal", sector: "Nonprofit" },
  { name: "Meridian", sector: "Travel" },
  { name: "Cobalt", sector: "Fintech" },
  { name: "Northwind", sector: "Logistics" },
  { name: "Portico", sector: "Property" },
  { name: "Verdant", sector: "Food" },
  { name: "Halo", sector: "Beauty" },
  { name: "Quill", sector: "Publishing" },
  { name: "Cadence", sector: "Health" },
  { name: "Ember & Oak", sector: "Retail" },
];

/* -------------------------------------------------------------------------- */
/*  Studio / About                                                            */
/* -------------------------------------------------------------------------- */

export const studio = {
  intro:
    "APAR is a branding and marketing studio. We help ambitious brands say something true — and say it well.",
  story: [
    "We started APAR with a stubborn belief: that strategy and craft should never sit in different rooms. Too many brands are strategised into beige, or designed into noise. We do both, together, under one roof.",
    "Today we're a small, senior team that works directly with founders and marketing leaders. No layers, no hand-offs — the people who make the work are the people you brief.",
  ],
  approach: [
    {
      title: "Listen first",
      body: "We start with the truth of the business, not a moodboard. Interviews, audits, and a lot of listening before a single pixel.",
    },
    {
      title: "Find the line",
      body: "Every brand has one idea that, once said, can't be unsaid. We find it and build everything around it.",
    },
    {
      title: "Make it real",
      body: "Strategy that can't be built is a slide deck. We design, write and ship until the idea exists in the world.",
    },
    {
      title: "Hand it over",
      body: "We leave you with systems and tools your team can run without us — and the principles to use them well.",
    },
  ] satisfies ValueItem[],
  values: [
    {
      title: "Clarity over cleverness",
      body: "If it needs explaining, it isn't finished. We choose the obvious idea over the impressive one, every time.",
    },
    {
      title: "Few, deep relationships",
      body: "We take on a handful of clients a year so each one gets our best thinking, not our leftover hours.",
    },
    {
      title: "Craft is non-negotiable",
      body: "The strategy can be right and the work can still be wrong. Both have to be excellent to ship.",
    },
    {
      title: "Honest in the room",
      body: "We'll tell you what we'd do if it were our money. That's what you're paying for.",
    },
  ] satisfies ValueItem[],
  team: [
    {
      name: "Priya Anand",
      role: "Founder & Strategy",
      image: {
        src: "/studio/team-1.svg",
        alt: "Portrait of Priya Anand",
        width: 800,
        height: 1000,
      },
    },
    {
      name: "Adam Reyes",
      role: "Executive Creative Director",
      image: {
        src: "/studio/team-2.svg",
        alt: "Portrait of Adam Reyes",
        width: 800,
        height: 1000,
      },
    },
    {
      name: "Renu Pillai",
      role: "Design Director",
      image: {
        src: "/studio/team-3.svg",
        alt: "Portrait of Renu Pillai",
        width: 800,
        height: 1000,
      },
    },
    {
      name: "Theo Okafor",
      role: "Head of Marketing",
      image: {
        src: "/studio/team-4.svg",
        alt: "Portrait of Theo Okafor",
        width: 800,
        height: 1000,
      },
    },
  ] satisfies TeamMember[],
};

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

/** The next project in the list, wrapping around — used for case-study footers. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
