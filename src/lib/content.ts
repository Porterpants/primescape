export type Service = {
  slug: string;
  name: string;
  summary: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "xeriscape",
    name: "Xeriscape & Water‑Wise Design",
    summary: "High-end desert-forward landscapes that look intentional, not empty.",
    bullets: [
      "Gravel + boulder composition",
      "Drought-tolerant planting plans",
      "Drip conversions + smart scheduling",
      "Weed barrier + edging where it actually matters",
    ],
  },
  {
    slug: "hardscape",
    name: "Pavers & Hardscape",
    summary: "Patios, walkways, and retaining features built for Utah heat and freeze cycles.",
    bullets: [
      "Base prep to spec (no shortcuts)",
      "Premium paver patterns + borders",
      "Steps, caps, and clean transitions",
      "Drainage-first planning",
    ],
  },
  {
    slug: "lighting",
    name: "Outdoor Lighting",
    summary: "Architectural lighting that makes the yard feel finished at night.",
    bullets: [
      "Path + accent lighting",
      "Transformer sizing + zoning",
      "Warm, consistent color temperature",
      "Cable management that disappears",
    ],
  },
  {
    slug: "irrigation",
    name: "Irrigation",
    summary: "Reliable irrigation installs and repairs with clean mapping and documentation.",
    bullets: [
      "Leak diagnostics",
      "Valve/manifold rebuilds",
      "Drip line optimization",
      "Controller upgrades",
    ],
  },
  {
    slug: "maintenance",
    name: "Premium Maintenance",
    summary: "Scheduled upkeep with photo documentation and clear standards.",
    bullets: [
      "Mowing + trimming",
      "Seasonal cleanups",
      "Bed maintenance",
      "Irrigation checks",
    ],
  },
];

export type CaseStudy = {
  title: string;
  location: string;
  tags: string[];
  before: {
    label: string;
    image: string;
  };
  after: {
    label: string;
    image: string;
  };
  highlights: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Modern Desert Refresh",
    location: "St. George, UT",
    tags: ["Xeriscape", "Lighting"],
    before: {
      label: "Before",
      image: "/portfolio/desert-before.svg",
    },
    after: {
      label: "After",
      image: "/portfolio/desert-after.svg",
    },
    highlights: [
      "Recomposed beds with clean lines",
      "Drip tuning + water-wise plant selection",
      "Warm path lighting for night presence",
    ],
  },
  {
    title: "Paver Patio + Walkway",
    location: "Washington, UT",
    tags: ["Hardscape"],
    before: {
      label: "Before",
      image: "/portfolio/paver-before.svg",
    },
    after: {
      label: "After",
      image: "/portfolio/paver-after.svg",
    },
    highlights: [
      "Proper base prep + compaction",
      "Border detail + crisp transitions",
      "Drainage improvements",
    ],
  },
];
