import "server-only";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "./supabase/config";
import { createSessionClient } from "./supabase/server";

/**
 * Call at the top of every admin page and server action.
 * Signed-out users go to the login page; signed-in users who are not in the
 * `admins` table are turned away. Row Level Security enforces this again in
 * the database, so even a bug here can't let anyone else write.
 */
export async function requireAdmin() {
  if (!isSupabaseConfigured) redirect("/admin/setup");

  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: admin } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!admin) redirect("/admin/login?error=not-admin");

  return { supabase, user };
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function splitList(input: FormDataEntryValue | null) {
  return String(input ?? "")
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}
