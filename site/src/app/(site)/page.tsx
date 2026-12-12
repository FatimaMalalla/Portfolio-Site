import Link from "next/link";
import type { CSSProperties } from "react";
import { ArtTile, ItemCard } from "@/components/ItemCard";
import { Media } from "@/components/Media";
import { BgWord, Letters, Marquee, PageTransition, Scribble, SpinBadge, tiltFor } from "@/components/Motion";
import { getAllItems, getProfile } from "@/lib/content";
import { SECTIONS } from "@/lib/site";

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Layout rhythm for the featured-projects grid: big, offset, centred… */
const PROJECT_SPANS = [
  "md:col-span-7",
  "md:col-span-5 md:mt-32",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:-mt-16",
];

export default async function HomePage() {
  const [profile, items] = await Promise.all([getProfile(), getAllItems()]);
  const featured = items.filter((i) => i.featured);
  const featuredWork = featured.filter((i) => i.category === "software" || i.category === "design");
  const featuredArt = featured.filter((i) => i.category === "sketchbook" || i.category === "paintings");
  const [first, ...rest] = profile.name.split(" ");

  return (
    <PageTransition>
      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden">
        <BgWord word="hello" className="-top-[4vw] -right-[6vw] text-[28vw] text-ink/[0.04]" />

        <div className="container-page relative pt-8 pb-12 sm:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow animate-rise">Portfolio · Vol. 01</p>
            <p className="flex animate-rise items-center gap-2 font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-olive" />
              </span>
              {profile.location ? `${profile.location} · ` : ""}open to projects
            </p>
          </div>

          <SpinBadge
            text="✦ write code ✦ design things ✦ make art "
            className="absolute top-20 right-6 hidden h-36 w-36 text-olive md:grid lg:top-24 lg:right-10 lg:h-44 lg:w-44"
          >
            <Scribble kind="star" className="h-10 w-10 text-ink" delay={900} />
          </SpinBadge>

          <h1 className="relative mt-6 sm:mt-10">
            <span className="relative inline-block text-[clamp(5.5rem,22vw,21rem)] leading-[0.8]">
              <Letters text={first.toUpperCase()} />
              {/* Handwritten note pointing back at the name */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-[62%] left-full ml-3 hidden w-max animate-rise font-normal tracking-normal [animation-delay:1.1s] sm:block"
              >
                <Scribble kind="arrow" className="h-14 w-14 rotate-90 text-sand" delay={1300} />
                <span className="scrawl -mt-2 block rotate-6 text-lg">that&apos;s me!</span>
              </span>
            </span>
            {rest.length > 0 && (
              <span
                className="relative z-10 -mt-[2.5vw] ml-[14vw] block w-fit animate-pop font-brand text-[clamp(3rem,11vw,10rem)] leading-none font-extrabold tracking-tight text-olive normal-case italic [animation-delay:650ms]"
                style={{ rotate: "-4deg" }}
              >
                {rest.join(" ")}
              </span>
            )}
          </h1>

          <p className="mt-10 max-w-5xl animate-rise text-[clamp(1.65rem,3.6vw,3.2rem)] leading-[1.15] [animation-delay:800ms]">
            <span className="font-sans font-bold">I write </span>
            <span className="font-display text-olive italic">code</span>
            <span className="font-sans font-bold">, </span>
            <span className="font-poster tracking-wide uppercase">design</span>{" "}
            <span className="font-brand font-semibold italic">interfaces</span>
            <span className="font-sans font-bold"> &amp; fill </span>
            <span className="relative inline-block font-scrawl text-[0.75em] text-sand">
              sketchbooks
              <Scribble kind="underline" className="absolute -bottom-3 left-0 h-4 w-full text-olive" delay={1500} />
            </span>{" "}
            <span className="font-serif text-muted italic">in between.</span>
          </p>

          {profile.intro && (
            <p className="mt-6 max-w-xl animate-rise font-serif text-lg leading-relaxed text-ink/70 [animation-delay:950ms]">
              {profile.intro}
            </p>
          )}

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-4 [animation-delay:1.05s]">
            <Link href="#tracklist" className="btn-primary">
              See the work ↓
            </Link>
            <Link href="/contact" className="btn-ghost">
              Say hi
            </Link>
            <span className="sticker animate-wobble" style={{ "--tilt": "6deg" } as Vars}>
              ★ est. 2026
            </span>
          </div>

          {/* Collage: one polaroid per side of the work */}
          <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-0">
            {SECTIONS.map((s, i) => {
              const cover = items.find((it) => it.category === s.key)?.cover_url;
              return (
                <li
                  key={s.key}
                  className="animate-rise"
                  style={{ animationDelay: `${1150 + i * 120}ms`, zIndex: i % 2 ? 1 : 2 } as Vars}
                >
                  <Link
                    href={`/${s.key}`}
                    className="group block sm:-mx-2"
                    aria-label={s.label}
                  >
                    <figure
                      className={`tape polaroid group-hover:-translate-y-3 group-hover:scale-105 group-hover:rotate-0! ${
                        i % 2 ? "sm:mt-10" : ""
                      }`}
                      style={{ "--tilt": tiltFor(i, 1.4), "--tape-tilt": tiltFor(i + 3) } as Vars}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                        <Media
                          src={cover}
                          alt=""
                          fill
                          loading="eager"
                          sizes="(min-width: 640px) 25vw, 50vw"
                          className="object-cover transition duration-700 group-hover:scale-110"
                        />
                      </div>
                      <figcaption className="absolute right-3 bottom-2.5 left-3 font-scrawl text-sm text-coal">
                        {s.short.toLowerCase()} →
                      </figcaption>
                    </figure>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────────── CROSSED TAPES ───────────── */}
      <div className="relative -mx-[5vw] overflow-hidden py-14">
        <Marquee
          className="-rotate-3 bg-olive py-4 font-poster text-4xl tracking-wide text-coal uppercase shadow-2xl shadow-black/40 sm:text-5xl"
          items={SECTIONS.map((s) => s.label)}
          separator="✦"
          speed={38}
        />
        <Marquee
          reverse
          className="relative -mt-5 rotate-2 bg-ink py-3 font-display text-2xl text-coal italic sm:text-3xl"
          items={["web apps", "mobile apps", "interfaces", "design systems", "pencil & ink", "oil & watercolour"]}
          separator="☆"
          speed={44}
        />
      </div>

      {/* ───────────── TRACKLIST ───────────── */}
      <section id="tracklist" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
        <BgWord word="side a" className="top-6 -left-[4vw] text-[24vw] text-ink/[0.04]" />
        <div className="container-page relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="reveal">
              <p className="eyebrow">Side A — the work</p>
              <h2 className="mt-3 text-[clamp(3.5rem,10vw,9rem)]">
                The <span className="outline-text text-olive">Track</span>list
              </h2>
            </div>
            <p className="scrawl reveal -rotate-6 text-lg">4 tracks · no skips</p>
          </div>

          <ol className="mt-12 border-t border-ink/15">
            {SECTIONS.map((s, i) => {
              const own = items.filter((it) => it.category === s.key);
              return (
                <li key={s.key} className="reveal-x">
                  <Link
                    href={`/${s.key}`}
                    className="group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/15 px-2 py-6 sm:gap-8 sm:px-4 md:py-8"
                  >
                    <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-olive transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-y-100" />
                    <span className="font-display text-3xl text-olive italic transition group-hover:text-coal md:text-5xl">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-poster text-[clamp(2.3rem,7vw,6.5rem)] leading-[0.95] uppercase transition duration-500 group-hover:translate-x-3 group-hover:text-coal">
                        {s.label}
                      </span>
                      <span className="mt-1 hidden font-serif text-muted italic transition group-hover:text-coal/80 sm:block">
                        {s.blurb}
                      </span>
                    </span>
                    <span className="flex items-center gap-4 text-right">
                      <span className="hidden font-sans text-xs font-bold tracking-widest text-muted uppercase transition group-hover:text-coal sm:block">
                        {own.length} {own.length === 1 ? "piece" : "pieces"}
                      </span>
                      <span className="grid h-12 w-12 -rotate-45 place-items-center rounded-full border-2 border-ink/30 text-xl transition duration-500 group-hover:rotate-0 group-hover:border-coal group-hover:bg-coal group-hover:text-ink">
                        →
                      </span>
                    </span>
                    {own[0]?.cover_url && (
                      <span
                        aria-hidden
                        className="polaroid pointer-events-none absolute top-1/2 right-[22%] z-10 hidden w-40 -translate-y-1/2 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 md:block"
                        style={{ "--tilt": tiltFor(i, 2) } as Vars}
                      >
                        <span className="relative block aspect-[4/5] overflow-hidden bg-sand">
                          <Media src={own[0].cover_url} alt="" fill sizes="160px" className="object-cover" />
                        </span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ───────────── SELECTED PROJECTS ───────────── */}
      {featuredWork.length > 0 && (
        <section className="relative bg-surface/40 py-20 sm:py-28">
          <div className="container-page">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Greatest hits</p>
                <h2 className="mt-3 text-[clamp(3rem,8vw,7rem)]">
                  Selected{" "}
                  <span className="relative inline-block font-display text-olive normal-case italic">
                    projects
                    <Scribble kind="circle" mode="view" className="absolute -inset-x-6 -inset-y-4 h-[140%] w-[120%] text-sand/70" />
                  </span>
                </h2>
              </div>
              <Link href="/software" className="btn-ghost">
                All the code →
              </Link>
            </div>
            <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8">
              {featuredWork.map((item, i) => (
                <div key={item.id} className={PROJECT_SPANS[i % PROJECT_SPANS.length]}>
                  <ItemCard item={item} index={i} size={i % 4 === 0 ? "lg" : "md"} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── LINER NOTES ───────────── */}
      <section className="container-page relative py-24 sm:py-32">
        <div className="reveal relative mx-auto max-w-4xl text-center">
          <span aria-hidden className="absolute -top-16 left-1/2 -translate-x-1/2 font-poster text-[10rem] leading-none text-olive/30">
            “
          </span>
          <p className="relative font-display text-[clamp(1.8rem,4vw,3.4rem)] leading-tight italic">
            Good work is part logic, part feeling,{" "}
            <span className="font-poster tracking-wide text-olive not-italic uppercase">and a little noise.</span>
          </p>
          <p className="scrawl mt-8 rotate-2 text-base">— liner notes, side B</p>
        </div>
      </section>

      {/* ───────────── ART WALL ───────────── */}
      {featuredArt.length > 0 && (
        <section className="paper relative overflow-hidden bg-deep/60 py-20 sm:py-28">
          <BgWord word="art" className="top-10 -right-[3vw] text-[30vw] text-olive/[0.07]" />
          <div className="container-page relative">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Off the screen</p>
                <h2 className="mt-3 text-[clamp(3rem,8vw,7rem)]">
                  From the <span className="font-scrawl text-[0.6em] text-sand normal-case">sketchbook</span>
                  <br />
                  &amp; <span className="font-display text-olive normal-case italic">easel</span>
                </h2>
              </div>
              <div className="flex gap-3">
                <Link href="/sketchbook" className="btn-ghost">
                  Sketches
                </Link>
                <Link href="/paintings" className="btn-accent">
                  Paintings
                </Link>
              </div>
            </div>
            <div className="mt-16 columns-1 gap-8 sm:columns-2 lg:columns-3">
              {featuredArt.map((item, i) => (
                <ArtTile key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── CALL TO ACTION ───────────── */}
      <section className="relative overflow-hidden bg-olive py-20 text-coal sm:py-28">
        <div className="container-page relative">
          <p className="scrawl -rotate-3 text-xl text-coal">go on, don&apos;t be shy</p>
          <Link href="/contact" className="group mt-4 block w-fit">
            <span className="block font-poster text-[clamp(4.5rem,17vw,16rem)] leading-[0.82] uppercase">
              Say{" "}
              <span className="outline-text transition duration-500 group-hover:outline-fill">hello</span>
              <span className="inline-block transition duration-500 group-hover:translate-x-4 group-hover:-rotate-12">
                →
              </span>
            </span>
          </Link>
          <Scribble kind="sparkle" mode="view" className="absolute top-0 right-8 h-16 w-16 text-coal sm:h-24 sm:w-24" />
          <Scribble kind="squiggle" mode="view" className="mt-6 h-6 w-48 text-coal" />
        </div>
      </section>
    </PageTransition>
  );
}
