import type { Item, Profile } from "./types";

/*
 * Placeholder content shown until Supabase is connected.
 * Once connected, everything comes from your /admin dashboard instead,
 * so you never need to edit this file.
 */

export const SEED_PROFILE: Profile = {
  name: "Fatema Malalla",
  tagline: "Developer · Designer · Artist",
  intro:
    "Placeholder intro: a line or two about what you're working on right now. Edit it in the admin dashboard.",
  bio: "Placeholder bio. Write a few sentences about who you are, what you do and what you care about. You can edit this from the admin dashboard.\n\nA second paragraph could cover your background, what you're learning now, and what you do away from the screen: drawing, painting, and anything else that inspires your work.",
  avatar_url: null,
  resume_url: null,
  email: "hello@example.com",
  location: "Bahrain",
  socials: [
    { label: "GitHub", url: "https://github.com/FatimaMalalla" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "Behance", url: "https://www.behance.net/" },
    { label: "Instagram", url: "https://www.instagram.com/" },
  ],
  skills: ["TypeScript", "React", "Next.js", "Node.js", "SQL", "UI Design", "UX Research", "Prototyping"],
  tools: ["Figma", "VS Code", "Git", "Supabase", "Procreate", "Watercolour", "Graphite"],
};

const base = {
  body: "",
  images: [],
  tags: [],
  role: "",
  medium: "",
  dimensions: "",
  repo_url: "",
  live_url: "",
  figma_url: "",
  featured: false,
  published: true,
  sort_order: 0,
  created_at: "2026-01-01T00:00:00Z",
  cover_alt: "Placeholder artwork",
} satisfies Partial<Item>;

const p = (n: number) => `/placeholders/ph-${n}.svg`;

const LOREM =
  "This is placeholder text. Describe the problem you set out to solve, who it was for, and why it mattered.\n\nThen walk through your process: the decisions you made, what you tried that didn't work, and what you learned along the way.\n\nFinish with the outcome: results, feedback, or what you would do next.";

export const SEED_ITEMS: Item[] = [
  {
    ...base,
    id: "s1",
    category: "software",
    slug: "sample-web-app",
    title: "Sample Web App",
    summary: "A full-stack app for organising everyday tasks, with real-time sync.",
    body: LOREM,
    cover_url: p(1),
    images: [
      { url: p(2), alt: "Placeholder screenshot" },
      { url: p(3), alt: "Placeholder screenshot" },
    ],
    tags: ["Next.js", "TypeScript", "Supabase"],
    role: "Full-stack developer",
    year: 2026,
    repo_url: "https://github.com/",
    live_url: "https://example.com",
    featured: true,
  },
  {
    ...base,
    id: "s2",
    category: "software",
    slug: "sample-api-service",
    title: "Sample API Service",
    summary: "A REST API with authentication, rate limiting and automated tests.",
    body: LOREM,
    cover_url: p(4),
    tags: ["Node.js", "PostgreSQL", "Docker"],
    role: "Backend developer",
    year: 2025,
    repo_url: "https://github.com/",
  },
  {
    ...base,
    id: "s3",
    category: "software",
    slug: "sample-mobile-app",
    title: "Sample Mobile App",
    summary: "A cross-platform habit tracker with offline support.",
    body: LOREM,
    cover_url: p(5),
    tags: ["React Native", "SQLite"],
    role: "Mobile developer",
    year: 2024,
  },
  {
    ...base,
    id: "d1",
    category: "design",
    slug: "sample-case-study",
    title: "Sample Case Study",
    summary: "Redesigning a booking flow to cut drop-off and make it accessible.",
    body: LOREM,
    cover_url: p(6),
    images: [
      { url: p(1), alt: "Placeholder wireframe" },
      { url: p(7), alt: "Placeholder final UI" },
    ],
    tags: ["UX Research", "Wireframing", "Figma"],
    role: "UI/UX designer",
    year: 2026,
    figma_url: "https://www.figma.com/",
    featured: true,
  },
  {
    ...base,
    id: "d2",
    category: "design",
    slug: "sample-design-system",
    title: "Sample Design System",
    summary: "A small component library with tokens, typography and documentation.",
    body: LOREM,
    cover_url: p(7),
    tags: ["Design Systems", "UI"],
    role: "Product designer",
    year: 2025,
  },
  ...[
    ["Morning Study", "Graphite on paper", 8],
    ["Hands, Again", "Ink on paper", 9],
    ["Café Corner", "Fineliner", 10],
    ["Botanical Page", "Graphite and wash", 11],
  ].map(
    ([title, medium, n], i): Item => ({
      ...base,
      id: `k${i}`,
      category: "sketchbook",
      slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
      title: String(title),
      summary: "A placeholder sketch. Replace it with your own drawing from the admin dashboard.",
      cover_url: p(Number(n)),
      medium: String(medium),
      year: 2026 - (i % 2),
      featured: i === 0,
    }),
  ),
  ...[
    ["Desert Light", "Acrylic on canvas", "50 × 70 cm", 12],
    ["Quiet Harbour", "Watercolour on paper", "30 × 40 cm", 13],
    ["Still Life in Sand", "Oil on canvas", "40 × 40 cm", 14],
  ].map(
    ([title, medium, dimensions, n], i): Item => ({
      ...base,
      id: `p${i}`,
      category: "paintings",
      slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: String(title),
      summary: "A placeholder painting. Share the story behind the piece here.",
      body: "Placeholder: what inspired this piece, how long it took, and what you were exploring with colour, light or texture.",
      cover_url: p(Number(n)),
      medium: String(medium),
      dimensions: String(dimensions),
      year: 2025 + (i % 2),
      featured: i === 0,
    }),
  ),
];
