import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type CSSProperties } from "react";
import { Gallery } from "@/components/Gallery";
import { Media } from "@/components/Media";
import { BgWord, Letters, Morph, PageTransition, Scribble } from "@/components/Motion";
import { Prose } from "@/components/Prose";
import { getAllItems, getItem, getItems } from "@/lib/content";
import { getSection, SECTIONS } from "@/lib/site";

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Placeholder used when a section has no items yet (a build needs at least one path). */
const EMPTY = "_";

export async function generateStaticParams() {
  const items = await getAllItems();
  return SECTIONS.map((s) => {
    const own = items.filter((i) => i.category === s.key);
    return own.length > 0
      ? own.map((i) => ({ section: s.key, slug: i.slug }))
      : [{ section: s.key, slug: EMPTY }];
  }).flat();
}

async function load(params: PageProps<"/[section]/[slug]">["params"]) {
  const { section: key, slug } = await params;
  const section = getSection(key);
  if (!section || slug === EMPTY) return null;
  const item = await getItem(section.key, slug);
  return item ? { section, item } : null;
}

export async function generateMetadata({ params }: PageProps<"/[section]/[slug]">): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { item } = data;
  return {
    title: item.title,
    description: item.summary,
    openGraph:
      item.cover_url && !item.cover_url.endsWith(".svg")
        ? { images: [{ url: item.cover_url, alt: item.cover_alt }] }
        : undefined,
  };
}

export default function ItemPage({ params }: PageProps<"/[section]/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16" aria-busy>
          <div className="h-28 w-3/4 animate-pulse rounded-lg bg-surface/60" />
          <div className="mt-10 aspect-[16/9] animate-pulse rounded-2xl bg-surface/50" />
        </div>
      }
    >
      <ItemContent params={params} />
    </Suspense>
  );
}

async function ItemContent({ params }: Pick<PageProps<"/[section]/[slug]">, "params">) {
  const data = await load(params);
  if (!data) notFound();
  const { section, item } = data;

  const siblings = await getItems(section.key);
  const idx = siblings.findIndex((i) => i.id === item.id);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1] ?? siblings[0];
  const isArt = section.layout === "wall";

  const facts = [
    ["Year", item.year],
    ["Role", item.role],
    ["Medium", item.medium],
    ["Size", item.dimensions],
    ["Section", section.label],
  ].filter(([, v]) => v) as [string, string | number][];

  const links = [
    ["Live site", item.live_url],
    ["Source code", item.repo_url],
    ["Figma", item.figma_url],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <PageTransition>
      <article className={isArt ? "paper" : ""}>
        {/* ───── Poster title ───── */}
        <header className="relative overflow-hidden">
          <BgWord word={section.short} className="top-0 -right-[5vw] text-[24vw] text-ink/[0.035]" />
          <div className="container-page relative pt-10 sm:pt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/${section.key}`}
                className="animate-rise font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase hover:text-olive"
              >
                ← {section.label}
              </Link>
              <p className="eyebrow animate-rise">
                No. {String(idx + 1).padStart(2, "0")} of {String(siblings.length).padStart(2, "0")}
              </p>
            </div>

            <h1 className="mt-6 max-w-6xl text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.85]">
              <Letters text={item.title} />
            </h1>
            {item.summary && (
              <p className="mt-6 max-w-2xl animate-rise font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-snug text-ink/85 italic [animation-delay:600ms]">
                {item.summary}
              </p>
            )}
          </div>
        </header>

        {/* ───── Cover ───── */}
        <div className="container-page relative mt-12">
          <div
            className={`relative mx-auto ${isArt ? "tape polaroid max-w-3xl" : "overflow-hidden rounded-3xl ring-1 ring-ink/10"}`}
            style={{ "--tilt": isArt ? "-1.5deg" : "0deg" } as Vars}
          >
            <Morph name={`cover-${item.id}`}>
              <Media
                src={item.cover_url}
                alt={item.cover_alt || item.title}
                width={1600}
                height={isArt ? 2000 : 1000}
                loading="eager"
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-auto w-full"
              />
            </Morph>
            {isArt && (
              <p className="absolute right-4 bottom-2.5 left-4 font-scrawl text-base text-coal">{item.title}</p>
            )}
          </div>
          {item.year && (
            <span
              className="sticker absolute -top-4 right-8 animate-pop text-xl sm:right-14 [animation-delay:900ms]"
              style={{ "--tilt": "7deg" } as Vars}
            >
              ★ {item.year}
            </span>
          )}
        </div>

        {/* ───── Story + liner-notes ticket ───── */}
        <div className="container-page mt-20 grid gap-14 lg:grid-cols-[1fr_340px]">
          <div className="reveal max-w-2xl">
            <p className="eyebrow mb-6">{isArt ? "The story behind it" : "The story"}</p>
            <Prose
              text={item.body || item.summary}
              className="font-serif text-lg first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-poster first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-olive"
            />
          </div>

          <aside className="reveal space-y-8">
            {/* Gig-ticket style facts */}
            <div className="relative rotate-1 rounded-xl border-2 border-dashed border-olive/50 bg-surface/60 p-6">
              <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-bg" aria-hidden />
              <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-bg" aria-hidden />
              <p className="font-poster text-2xl tracking-wide uppercase">Liner notes</p>
              <p className="scrawl text-xs">admit one ✦</p>
              <dl className="mt-5 space-y-3">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
                    <dt className="eyebrow">{k}</dt>
                    <dd className="text-right font-display text-lg italic">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {item.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {links.length > 0 && (
              <div className="flex flex-col gap-3">
                {links.map(([label, url], i) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={i === 0 ? "btn-primary" : "btn-ghost"}
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>

        {/* ───── Gallery ───── */}
        {item.images.length > 0 && (
          <section className="container-page mt-24">
            <div className="reveal mb-8 flex items-end gap-4">
              <h2 className="text-[clamp(3rem,7vw,6rem)]">
                The <span className="font-display text-olive normal-case italic">gallery</span>
              </h2>
              <Scribble kind="sparkle" mode="view" className="mb-4 h-10 w-10 text-sand" />
            </div>
            <Gallery images={item.images} />
          </section>
        )}

        {/* ───── Prev / next ───── */}
        <nav aria-label="More work" className="mt-28 border-t border-ink/10">
          <div className="container-page grid gap-6 py-10 sm:grid-cols-[auto_1fr]">
            {prev ? (
              <Link href={`/${section.key}/${prev.slug}`} className="group self-end">
                <span className="eyebrow">← Previous</span>
                <span className="mt-1 block font-display text-2xl italic transition group-hover:-translate-x-1 group-hover:text-olive">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && next.id !== item.id && (
              <Link href={`/${section.key}/${next.slug}`} className="group sm:text-right">
                <span className="eyebrow">Next track →</span>
                <span className="mt-1 block font-poster text-[clamp(2.8rem,7vw,6rem)] leading-[0.9] uppercase transition duration-500 group-hover:text-olive sm:group-hover:-translate-x-3">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </article>
    </PageTransition>
  );
}
