import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type CSSProperties } from "react";
import { ArtTile } from "@/components/ItemCard";
import { Media } from "@/components/Media";
import { BgWord, Letters, Marquee, Morph, PageTransition, Scribble, tiltFor } from "@/components/Motion";
import { getItems } from "@/lib/content";
import { getSection, SECTIONS } from "@/lib/site";
import type { Item } from "@/lib/types";

type Vars = CSSProperties & Record<`--${string}`, string>;

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.key }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const section = getSection((await params).section);
  return section ? { title: section.label, description: section.blurb } : {};
}

export default function SectionPage({ params }: PageProps<"/[section]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SectionContent params={params} />
    </Suspense>
  );
}

function PageSkeleton() {
  return (
    <div className="container-page py-16" aria-busy>
      <div className="h-32 w-3/4 animate-pulse rounded-lg bg-surface/60" />
      <div className="mt-14 aspect-[16/7] animate-pulse rounded-2xl bg-surface/50" />
    </div>
  );
}

async function SectionContent({ params }: Pick<PageProps<"/[section]">, "params">) {
  const section = getSection((await params).section);
  if (!section) notFound();

  const items = await getItems(section.key);
  const isWall = section.layout === "wall";
  const n = SECTIONS.findIndex((s) => s.key === section.key);
  const next = SECTIONS[(n + 1) % SECTIONS.length];
  const tags = [...new Set(items.flatMap((i) => (isWall ? [i.medium] : i.tags)).filter(Boolean))];

  return (
    <PageTransition>
      <div className={isWall ? "paper" : ""}>
        {/* ───── Poster header ───── */}
        <header className="relative overflow-hidden">
          <BgWord word={section.short} className="-top-[2vw] -right-[4vw] text-[26vw] text-ink/[0.04]" />
          <div className="container-page relative pt-10 pb-12 sm:pt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow animate-rise">
                Track 0{n + 1} / 0{SECTIONS.length}
              </p>
              <Link href="/#tracklist" className="animate-rise font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase hover:text-olive">
                ← All tracks
              </Link>
            </div>

            <h1 className="relative mt-6 max-w-6xl text-[clamp(4rem,13vw,12.5rem)] leading-[0.82]">
              {section.label.split(" ").map((word, w, words) => (
                <span key={word} className={`block ${w % 2 ? "ml-[8vw] text-olive" : ""}`}>
                  <Letters text={word} delay={w * words[0].length * 55} />
                </span>
              ))}
            </h1>

            <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-6">
              <p className="max-w-md animate-rise font-display text-2xl leading-snug italic [animation-delay:700ms]">
                {section.blurb}
              </p>
              <span
                className="sticker animate-pop text-lg [animation-delay:900ms]"
                style={{ "--tilt": "5deg" } as Vars}
              >
                {items.length} {items.length === 1 ? "piece" : "pieces"}
              </span>
              <span className="scrawl hidden animate-rise -rotate-3 text-base [animation-delay:1.1s] md:block">
                {isWall ? "hover to straighten them →" : "scroll for the full story ↓"}
              </span>
            </div>
          </div>
        </header>

        {tags.length > 2 && (
          <Marquee
            className="border-y border-ink/10 py-3 font-sans text-sm font-bold tracking-[0.25em] text-muted uppercase"
            items={tags}
            separator="·"
            speed={40}
          />
        )}

        {/* ───── The work ───── */}
        <div className="container-page py-16 sm:py-24">
          {items.length === 0 ? (
            <div className="reveal mx-auto max-w-xl rounded-3xl border-2 border-dashed border-ink/20 p-14 text-center">
              <p className="font-poster text-4xl uppercase">Coming soon</p>
              <p className="scrawl mt-3 -rotate-2">still in the sketchbook…</p>
            </div>
          ) : isWall ? (
            <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
              {items.map((item, i) => (
                <ArtTile key={item.id} item={item} index={i} eager={i < 3} />
              ))}
            </div>
          ) : (
            <ol className="space-y-28 sm:space-y-36">
              {items.map((item, i) => (
                <li key={item.id}>
                  <ProjectRow item={item} index={i} />
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* ───── Next section ───── */}
        <Link href={`/${next.key}`} className="group relative block overflow-hidden border-t border-ink/10 bg-deep/70">
          <span className="absolute inset-0 origin-left scale-x-0 bg-olive transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-x-100" />
          <div className="container-page relative flex flex-wrap items-end justify-between gap-6 py-16 sm:py-20">
            <div>
              <p className="eyebrow transition group-hover:text-coal">Next track</p>
              <p className="mt-2 font-poster text-[clamp(3rem,9vw,8rem)] leading-[0.85] uppercase transition duration-500 group-hover:translate-x-4 group-hover:text-coal">
                {next.label}
              </p>
            </div>
            <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink/30 text-3xl transition duration-500 group-hover:rotate-[-30deg] group-hover:border-coal group-hover:bg-coal group-hover:text-ink">
              →
            </span>
          </div>
        </Link>
      </div>
    </PageTransition>
  );
}

/** Zig-zag row: big image one side, giant number and story on the other. */
function ProjectRow({ item, index }: { item: Item; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Link href={`/${item.category}/${item.slug}`} className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <div
        className={`reveal-tilt relative md:col-span-7 ${flip ? "md:order-2" : ""}`}
        style={{ "--from-tilt": tiltFor(index, 2) } as Vars}
      >
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/10 transition duration-700 [rotate:var(--tilt)] group-hover:rotate-0! group-hover:ring-olive/60"
          style={{ "--tilt": tiltFor(index, 0.6) } as Vars}
        >
          <Morph name={`cover-${item.id}`}>
            <Media
              src={item.cover_url}
              alt={item.cover_alt || item.title}
              fill
              loading={index < 2 ? "eager" : "lazy"}
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </Morph>
        </div>
        {item.year && (
          <span
            className={`sticker absolute -top-4 text-base ${flip ? "-left-3" : "-right-3"}`}
            style={{ "--tilt": tiltFor(index + 1, 2) } as Vars}
          >
            {item.year}
          </span>
        )}
      </div>

      <div className={`reveal md:col-span-5 ${flip ? "md:order-1 md:text-right" : ""}`}>
        <span className="block font-poster text-[clamp(5rem,10vw,9rem)] leading-none text-olive/70 outline-text">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="-mt-4 text-[clamp(2.6rem,5vw,4.5rem)] transition duration-500 group-hover:text-olive">{item.title}</h2>
        {item.role && <p className="mt-3 font-brand text-sm font-semibold text-muted italic">{item.role}</p>}
        {item.summary && <p className="mt-4 font-serif text-lg leading-relaxed text-ink/80 italic">{item.summary}</p>}
        {item.tags.length > 0 && (
          <ul className={`mt-5 flex flex-wrap gap-1.5 ${flip ? "md:justify-end" : ""}`}>
            {item.tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-7 inline-flex items-center gap-3 font-sans text-xs font-bold tracking-[0.25em] text-olive uppercase">
          Read the story
          <span className="relative inline-block w-10">
            <Scribble
              kind="underline"
              mode="still"
              className="absolute top-1/2 h-3 w-10 -translate-y-1/2 text-olive transition-[clip-path] duration-500 [clip-path:inset(0_60%_0_0)] group-hover:[clip-path:inset(0)]"
            />
          </span>
          →
        </span>
      </div>
    </Link>
  );
}
