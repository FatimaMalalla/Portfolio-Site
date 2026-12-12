import type { SectionKey } from "./types";

/** Site-wide settings that rarely change. Everything else is edited in /admin. */
export const SITE = {
  name: "Fatema Malalla",
  description:
    "Portfolio of Fatema Malalla: software engineering, UI/UX design, sketchbook drawings and paintings.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export type SectionConfig = {
  key: SectionKey;
  label: string;
  short: string;
  blurb: string;
  /** cards = project/case-study cards, wall = masonry art wall */
  layout: "cards" | "wall";
};

export const SECTIONS: SectionConfig[] = [
  {
    key: "software",
    label: "Software Engineering",
    short: "Code",
    blurb: "Apps, tools and experiments: what I build and how I build it.",
    layout: "cards",
  },
  {
    key: "design",
    label: "UI/UX Design",
    short: "Design",
    blurb: "Case studies: research, flows, wireframes and the final interface.",
    layout: "cards",
  },
  {
    key: "sketchbook",
    label: "Sketchbook",
    short: "Sketches",
    blurb: "Pages from my sketchbooks: studies, doodles and ideas in pencil and ink.",
    layout: "wall",
  },
  {
    key: "paintings",
    label: "Paintings",
    short: "Paintings",
    blurb: "Finished pieces on canvas and paper, and the stories behind them.",
    layout: "wall",
  },
];

export const SECTION_KEYS = SECTIONS.map((s) => s.key);

export function getSection(key: string): SectionConfig | undefined {
  return SECTIONS.find((s) => s.key === key);
}

export const NAV = [
  ...SECTIONS.map((s) => ({ href: `/${s.key}`, label: s.short })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
