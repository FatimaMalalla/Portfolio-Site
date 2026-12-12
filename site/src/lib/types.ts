export type SectionKey = "software" | "design" | "sketchbook" | "paintings";

export type ImageRef = { url: string; alt: string };

export type Item = {
  id: string;
  category: SectionKey;
  slug: string;
  title: string;
  summary: string;
  body: string;
  cover_url: string | null;
  cover_alt: string;
  images: ImageRef[];
  tags: string[];
  year: number | null;
  /** Software/design: your role. */
  role: string;
  /** Art: e.g. "Graphite on paper". */
  medium: string;
  /** Art: e.g. "30 × 40 cm". */
  dimensions: string;
  repo_url: string;
  live_url: string;
  figma_url: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
};

export type SocialLink = { label: string; url: string };

export type Profile = {
  name: string;
  tagline: string;
  intro: string;
  bio: string;
  avatar_url: string | null;
  resume_url: string | null;
  email: string;
  location: string;
  socials: SocialLink[];
  skills: string[];
  tools: string[];
};

export type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};
