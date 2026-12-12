"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Scribble } from "@/components/Motion";

export type AdminLink = { href: string; label: string };

/** Sidebar links, numbered like a setlist; the current one gets a hand-drawn underline. */
export function AdminNav({ links }: { links: AdminLink[] }) {
  const pathname = usePathname();
  const category = useSearchParams().get("category");
  const current = category ? `${pathname}?category=${category}` : pathname;

  return (
    <ul className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
      {links.map((l, i) => {
        const active = current === l.href;
        return (
          <li key={l.href} className="shrink-0">
            <Link
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`group relative flex items-baseline gap-3 rounded-lg px-3 py-2 transition hover:bg-ink/5 ${
                active ? "text-olive" : "text-ink/80 hover:text-ink"
              }`}
            >
              <span className="font-display text-xs text-muted italic">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative font-poster text-xl tracking-wide whitespace-nowrap uppercase">
                {l.label}
                <Scribble
                  kind="underline"
                  mode="still"
                  className={`absolute -bottom-1.5 left-0 h-2 w-full text-olive transition-[clip-path] duration-500 ${
                    active ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)]"
                  }`}
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
