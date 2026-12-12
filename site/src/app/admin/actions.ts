"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, slugify, splitList } from "@/lib/admin";
import { CONTENT_TAG } from "@/lib/content";
import { SECTION_KEYS } from "@/lib/site";
import type { ImageRef, SectionKey, SocialLink } from "@/lib/types";

export type FormState = { error?: string; ok?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

function safeUrl(value: string) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

/** The gallery list sent by the form, or null if it can't be read (never silently empty). */
function parseImages(raw: string): ImageRef[] | null {
  try {
    const list = JSON.parse(raw || "[]");
    return Array.isArray(list)
      ? list
          .filter((i) => i && typeof i.url === "string" && safeUrl(i.url))
          .map((i) => ({ url: i.url, alt: String(i.alt ?? "").slice(0, 300) }))
      : null;
  } catch {
    return null;
  }
}

export async function saveItem(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const id = str(fd, "id");
  const category = str(fd, "category") as SectionKey;
  if (!SECTION_KEYS.includes(category)) return { error: "Choose a section." };

  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };

  const slug = slugify(str(fd, "slug") || title);
  if (!slug) return { error: "The URL name needs at least one letter or number." };

  const cover_url = safeUrl(str(fd, "cover_url")) || null;
  const cover_alt = str(fd, "cover_alt");
  if (cover_url && !cover_alt) return { error: "Add alt text for the cover image (describe it for screen readers)." };

  const images = parseImages(str(fd, "images"));
  if (!images) return { error: "The gallery list couldn't be read, so nothing was saved. Reload the page and try again." };
  if (images.some((i) => !i.alt.trim())) return { error: "Every gallery image needs alt text." };

  const yearRaw = str(fd, "year");
  const year = yearRaw ? Number.parseInt(yearRaw, 10) : null;
  if (year !== null && (Number.isNaN(year) || year < 1900 || year > 2100)) {
    return { error: "Year looks wrong." };
  }

  const row = {
    category,
    slug,
    title,
    summary: str(fd, "summary"),
    body: str(fd, "body"),
    cover_url,
    cover_alt,
    images,
    tags: splitList(fd.get("tags")),
    year,
    role: str(fd, "role"),
    medium: str(fd, "medium"),
    dimensions: str(fd, "dimensions"),
    repo_url: safeUrl(str(fd, "repo_url")),
    live_url: safeUrl(str(fd, "live_url")),
    figma_url: safeUrl(str(fd, "figma_url")),
    featured: fd.get("featured") === "on",
    published: fd.get("published") === "on",
    sort_order: Number.parseInt(str(fd, "sort_order") || "0", 10) || 0,
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await supabase.from("items").update(row).eq("id", id)
    : await supabase.from("items").insert(row);

  if (error) {
    if (error.code === "23505") return { error: `Another ${category} item already uses the URL name "${slug}".` };
    return { error: `Could not save: ${error.message}` };
  }

  updateTag(CONTENT_TAG);
  redirect(`/admin?category=${category}&saved=${encodeURIComponent(title)}`);
}

export async function deleteItem(fd: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("items").delete().eq("id", str(fd, "id"));
  updateTag(CONTENT_TAG);
}

export async function togglePublished(fd: FormData) {
  const { supabase } = await requireAdmin();
  await supabase
    .from("items")
    .update({ published: fd.get("published") !== "true" })
    .eq("id", str(fd, "id"));
  updateTag(CONTENT_TAG);
}

export async function saveProfile(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const socials: SocialLink[] = String(fd.get("socials") ?? "")
    .split("\n")
    .map((line) => line.split("|").map((s) => s.trim()))
    .filter(([label, url]) => label && safeUrl(url ?? ""))
    .map(([label, url]) => ({ label, url: safeUrl(url) }));

  const { error } = await supabase
    .from("profile")
    .update({
      name: str(fd, "name"),
      tagline: str(fd, "tagline"),
      intro: str(fd, "intro"),
      bio: str(fd, "bio"),
      email: str(fd, "email"),
      location: str(fd, "location"),
      avatar_url: safeUrl(str(fd, "avatar_url")) || null,
      resume_url: safeUrl(str(fd, "resume_url")) || null,
      socials,
      skills: splitList(fd.get("skills")),
      tools: splitList(fd.get("tools")),
    })
    .eq("id", 1);

  if (error) return { error: `Could not save: ${error.message}` };
  updateTag(CONTENT_TAG);
  return { ok: "Profile saved." };
}

export async function deleteMessage(fd: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("messages").delete().eq("id", str(fd, "id"));
  updateTag("messages");
}

export async function signOut() {
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
