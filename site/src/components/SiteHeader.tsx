"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Brand } from "./Brand";
import { Scribble } from "./Motion";

export function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // The menu closes itself whenever the page changes.
  const open = openOn === pathname;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Lock page scroll while the menu is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 border-b border-ink/10 bg-bg/80 backdrop-blur-md"
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Brand className="relative z-50" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative flex items-baseline gap-1.5 py-2 font-sans text-xs font-bold tracking-[0.18em] uppercase"
                >
                  <span className="font-display text-[0.7rem] tracking-normal text-olive italic">0{i + 1}</span>
                  <span className={isActive(item.href) ? "text-olive" : "text-ink/85 group-hover:text-ink"}>
                    {item.label}
                  </span>
                  <Scribble
                    kind="squiggle"
                    mode="still"
                    strokeWidth={2}
                    className={`absolute -bottom-1 left-0 h-2 w-full text-olive transition-[clip-path] duration-500 ${
                      isActive(item.href)
                        ? "[clip-path:inset(0_0_0_0)]"
                        : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="relative z-50 flex items-center gap-3 font-sans text-xs font-bold tracking-[0.2em] uppercase lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
          <span className="relative block h-3 w-6" aria-hidden>
            <span className={`absolute left-0 h-0.5 w-6 bg-ink transition duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span
              className={`absolute left-0 h-0.5 bg-olive transition-all duration-300 ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`}
            />
          </span>
        </button>
      </div>
    </header>

      {/* Full-screen mobile menu (outside the header so it can cover the whole screen) */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="paper fixed inset-0 z-40 flex h-dvh flex-col justify-center overflow-y-auto bg-deep px-6 pt-20 pb-10 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group flex items-baseline gap-4 font-poster text-6xl leading-[1.05] uppercase sm:text-7xl"
                >
                  <span className="font-display text-xl text-olive normal-case italic">0{i + 1}</span>
                  <span className="transition duration-300 group-hover:translate-x-3 group-hover:text-olive group-aria-[current=page]:text-olive">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="scrawl mt-10 -rotate-3 text-lg">psst… the art is my favourite part ↑</p>
        </nav>
      )}
    </>
  );
}
