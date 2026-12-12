import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin";
import { SEED_PROFILE } from "@/lib/seed";
import type { Profile } from "@/lib/types";
import { AdminTitle } from "../../AdminUI";
import { ProfileForm } from "../../ProfileForm";

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="scrawl text-sm">one sec…</p>}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("profile").select("*").eq("id", 1).maybeSingle();
  const profile: Profile = { ...SEED_PROFILE, ...(data ?? {}) };

  return (
    <div>
      <AdminTitle eyebrow="Profile · the About page" title="All about you" note="this is what visitors read about you" />
      <ProfileForm profile={profile} />
    </div>
  );
}
