import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { SEED_ITEMS, SEED_PROFILE } from "./seed";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/public";
import type { Item, Profile, SectionKey } from "./types";

/** Cache tag for all public content. Admin saves call updateTag(CONTENT_TAG). */
export const CONTENT_TAG = "content";

function bySortOrder(a: Item, b: Item) {
  return (
    a.sort_order - b.sort_order ||
    (b.year ?? 0) - (a.year ?? 0) ||
    b.created_at.localeCompare(a.created_at)
  );
}

export function normalizeItem(row: Partial<Item>): Item {
  return {
    id: row.id ?? "",
    category: (row.category ?? "software") as SectionKey,
    slug: row.slug ?? "",
    title: row.title ?? "Untitled",
    summary: row.summary ?? "",
    body: row.body ?? "",
    cover_url: row.cover_url ?? null,
    cover_alt: row.cover_alt ?? "",
    images: Array.isArray(row.images) ? row.images : [],
    tags: row.tags ?? [],
    year: row.year ?? null,
    role: row.role ?? "",
    medium: row.medium ?? "",
    dimensions: row.dimensions ?? "",
    repo_url: row.repo_url ?? "",
    live_url: row.live_url ?? "",
    figma_url: row.figma_url ?? "",
    featured: row.featured ?? false,
    published: row.published ?? false,
    sort_order: row.sort_order ?? 0,
    created_at: row.created_at ?? "",
  };
}

/**
 * Good results are cached until an admin edit. A failed read is cached for
 * about a minute only, so a brief database hiccup can't blank the site for long.
 */
function cacheFor(failed: boolean) {
  if (failed) cacheLife("minutes");
  else cacheLife("max");
}

/** All published items, newest first within each sort group. */
export async function getAllItems(): Promise<Item[]> {
  "use cache";
  cacheTag(CONTENT_TAG);

  if (!isSupabaseConfigured) {
    cacheFor(false);
    return [...SEED_ITEMS].sort(bySortOrder);
  }

  const { data, error } = await createPublicClient()
    .from("items")
    .select("*")
    .eq("published", true);

  cacheFor(Boolean(error));
  if (error) {
    console.error("Failed to load items:", error.message);
    return [];
  }
  return (data ?? []).map(normalizeItem).sort(bySortOrder);
}

export async function getItems(category: SectionKey) {
  return (await getAllItems()).filter((i) => i.category === category);
}

export async function getItem(category: SectionKey, slug: string) {
  return (await getItems(category)).find((i) => i.slug === slug);
}

export async function getFeatured() {
  return (await getAllItems()).filter((i) => i.featured);
}

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheTag(CONTENT_TAG);

  if (!isSupabaseConfigured) {
    cacheFor(false);
    return SEED_PROFILE;
  }

  const { data, error } = await createPublicClient()
    .from("profile")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  cacheFor(Boolean(error));
  if (error) console.error("Failed to load profile:", error.message);
  return { ...SEED_PROFILE, ...(data ?? {}) };
}
