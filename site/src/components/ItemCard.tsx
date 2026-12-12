import Link from "next/link";
import type { CSSProperties } from "react";
import type { Item } from "@/lib/types";
import { Media } from "./Media";
import { Morph, tiltFor } from "./Motion";

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Poster-style card for software projects and design case studies. */
export function ItemCard({
  item,
  index = 0,
  eager = false,
  size = "md",
}: {
  item: Item;
  index?: number;
  eager?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <Link
      href={`/${item.category}/${item.slug}`}
      className="reveal-tilt group relative block"
      style={{ "--from-tilt": tiltFor(index, 2) } as Vars}
    >
      <div className="relative overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/10 transition duration-500 group-hover:-rotate-1 group-hover:ring-olive/60">
        <div className={`relative overflow-hidden ${size === "lg" ? "aspect-[4/3]" : "aspect-[3/2]"}`}>
          <Morph name={`cover-${item.id}`}>
            <Media
              src={item.cover_url}
              alt={item.cover_alt || item.title}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes={size === "lg" ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
              className="object-cover transition duration-700 group-hover:scale-105 group-hover:saturate-125"
            />
          </Morph>
          <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/10 to-transparent" />
          <span className="absolute top-3 left-4 font-poster text-6xl leading-none text-ink/90 outline-text">
            {String(index + 1).padStart(2, "0")}
          </span>
          {item.year && (
            <span className="sticker absolute top-4 right-4" style={{ "--tilt": tiltFor(index + 1, 1.5) } as Vars}>
              {item.year}
            </span>
          )}
          <h3
            className={`absolute right-4 bottom-3 left-4 font-poster leading-[0.95] uppercase transition duration-500 group-hover:-translate-y-1 ${
              size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl"
            }`}
          >
            {item.title}
          </h3>
        </div>
        <div className="flex flex-col gap-3 p-5">
          {item.summary && <p className="font-serif text-[0.95rem] leading-relaxed text-ink/80 italic">{item.summary}</p>}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {item.tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {item.tags.slice(0, 4).map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <span className="ml-auto font-sans text-xs font-bold tracking-widest text-olive uppercase">
              Read{" "}
              <span className="inline-block transition duration-300 group-hover:translate-x-1.5">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Taped polaroid for drawings and paintings on the collage wall. */
export function ArtTile({ item, index = 0, eager = false }: { item: Item; index?: number; eager?: boolean }) {
  return (
    <Link
      href={`/${item.category}/${item.slug}`}
      className="reveal-tilt group mb-10 block break-inside-avoid px-2"
      style={{ "--from-tilt": tiltFor(index + 3, 3) } as Vars}
    >
      <figure
        className="tape polaroid group-hover:z-10 group-hover:scale-[1.03] group-hover:rotate-0!"
        style={{ "--tilt": tiltFor(index), "--tape-tilt": tiltFor(index + 2, 1.5) } as Vars}
      >
        <div className="overflow-hidden bg-sand">
          <Morph name={`cover-${item.id}`}>
            <Media
              src={item.cover_url}
              alt={item.cover_alt || item.title}
              loading={eager ? "eager" : "lazy"}
              width={900}
              height={1100}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full transition duration-700 group-hover:scale-105"
            />
          </Morph>
        </div>
        <figcaption className="absolute right-3 bottom-2 left-3 flex items-baseline justify-between gap-2 text-coal">
          <span className="font-scrawl text-sm">{item.title}</span>
          <span className="shrink-0 font-sans text-[0.65rem] font-bold tracking-wider text-taupe uppercase">
            {item.year}
          </span>
        </figcaption>
      </figure>
      {item.medium && (
        <p className="mt-3 text-center font-display text-sm text-muted italic">{item.medium}</p>
      )}
    </Link>
  );
}
