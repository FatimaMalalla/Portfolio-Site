import Link from "next/link";
import { getProfile } from "@/lib/content";
import { NAV, SITE } from "@/lib/site";
import { Marquee, Scribble } from "./Motion";

export async function SiteFooter() {
  const profile = await getProfile();

  return (
    <footer className="mt-auto overflow-hidden bg-deep text-ink">
      <Marquee
        className="border-y border-ink/10 py-3 font-display text-lg italic text-muted"
        speed={50}
        items={["thanks for scrolling", "made with code & paint", "stay curious", "turn it up"]}
      />

      <div className="container-page relative z-10 grid gap-12 pt-16 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="eyebrow">The end (for now)</p>
          <p className="mt-4 max-w-sm font-display text-3xl leading-tight italic">
            {profile.tagline}
          </p>
          <Link href="/contact" className="group mt-6 inline-flex items-center gap-3 font-poster text-2xl uppercase">
            Get in touch
            <span className="inline-block transition duration-300 group-hover:translate-x-2 group-hover:-rotate-12">→</span>
          </Link>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-sans text-sm text-ink/75 transition hover:pl-2 hover:text-olive">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2">
            {profile.socials.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-ink/75 transition hover:pl-2 hover:text-olive"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="font-sans text-sm text-ink/75 transition hover:pl-2 hover:text-olive">
                  {profile.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Giant signature across the bottom */}
      <div className="pointer-events-none relative px-2">
        <p
          aria-hidden
          className="text-center font-poster text-[18.5vw] leading-[0.8] text-ink/10 uppercase outline-text select-none"
        >
          {SITE.name.split(" ")[0]}
        </p>
        <Scribble kind="underline" mode="view" className="absolute bottom-[8%] left-[18%] h-[3vw] w-[64%] text-olive/60" />
      </div>

      <div className="border-t border-ink/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-5 font-sans text-xs text-muted">
          <p>© {SITE.name}. Designed &amp; built by hand.</p>
          <p className="font-scrawl text-sand">no templates were harmed ✌</p>
        </div>
      </div>
    </footer>
  );
}
