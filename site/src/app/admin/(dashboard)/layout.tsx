import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { Brand } from "@/components/Brand";
import { Marquee } from "@/components/Motion";
import { SECTIONS } from "@/lib/site";
import { signOut } from "../actions";
import { AdminNav } from "../AdminNav";

const LINKS = [
  { href: "/admin", label: "All content" },
  ...SECTIONS.map((s) => ({ href: `/admin?category=${s.key}`, label: s.label })),
  { href: "/admin/profile", label: "Profile & About" },
  { href: "/admin/messages", label: "Messages" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="relative border-b border-ink/10 bg-deep text-ink md:sticky md:top-0 md:h-dvh md:w-72 md:shrink-0 md:overflow-y-auto md:border-r md:border-b-0">
        <div className="flex h-full flex-col gap-6 p-5 md:p-6">
          <div className="flex items-center justify-between gap-4 md:block">
            <div>
              <Brand className="text-2xl text-ink!" />
              <span
                className="sticker mt-3 inline-block text-xs"
                style={{ "--tilt": "-4deg" } as CSSProperties}
              >
                Backstage · crew only
              </span>
            </div>
          </div>

          <nav aria-label="Admin">
            <Suspense fallback={null}>
              <AdminNav links={LINKS} />
            </Suspense>
          </nav>

          <div className="flex gap-2 md:mt-auto md:flex-col">
            <Link href="/" target="_blank" className="btn-ghost">
              View site ↗
            </Link>
            <form action={signOut}>
              <button type="submit" className="btn w-full text-muted hover:bg-ink/5 hover:text-ink">
                Sign out
              </button>
            </form>
            <p className="scrawl mt-2 hidden -rotate-2 text-xs md:block">only you can see this side ✌</p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Marquee
          className="border-b border-ink/10 bg-olive py-1.5 font-sans text-[0.7rem] font-bold tracking-[0.3em] text-coal uppercase"
          items={["Backstage", "Upload new work", "Drafts stay hidden", "Alt text on every image", "Changes go live instantly"]}
          separator="✦"
          speed={50}
        />
        <main className="min-w-0 flex-1 p-5 md:p-10 lg:p-14">{children}</main>
      </div>
    </div>
  );
}
