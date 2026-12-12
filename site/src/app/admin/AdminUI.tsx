import type { CSSProperties } from "react";
import { Letters, Scribble } from "@/components/Motion";

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Poster-style page title used on every admin screen. */
export function AdminTitle({
  eyebrow,
  title,
  note,
  children,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative flex flex-wrap items-end justify-between gap-6 border-b border-ink/10 pb-8">
      <div className="min-w-0">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-3 text-[clamp(2.8rem,6vw,5rem)] leading-[0.85] break-words">
          <Letters text={title} />
        </h1>
        {note && (
          <p className="scrawl mt-3 -rotate-2 animate-rise text-sm [animation-delay:500ms]">{note}</p>
        )}
      </div>
      {children && <div className="flex flex-wrap gap-2 animate-rise [animation-delay:300ms]">{children}</div>}
    </header>
  );
}

/** A numbered block inside a form: "01 — The basics". */
export function FormBlock({
  n,
  title,
  note,
  children,
}: {
  n: number;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative rounded-2xl bg-surface/50 p-5 ring-1 ring-ink/10 sm:p-7">
      <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-poster text-5xl leading-none text-olive/70 outline-text">
          {String(n).padStart(2, "0")}
        </span>
        <h2 className="font-poster text-3xl tracking-wide uppercase">{title}</h2>
        {note && <span className="scrawl -rotate-2 text-xs">{note}</span>}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

/** Status message pill (saved / error). */
export function Notice({ tone, children }: { tone: "ok" | "error"; children: React.ReactNode }) {
  return (
    <p
      role={tone === "ok" ? "status" : "alert"}
      className={`sticker animate-pop text-sm ${tone === "ok" ? "" : "bg-ink! text-coal!"}`}
      style={{ "--tilt": tone === "ok" ? "-1.5deg" : "1.5deg" } as Vars}
    >
      {tone === "ok" ? "✓ " : "✕ "}
      {children}
    </p>
  );
}

/** Dashed empty state with a scrawled note. */
export function Empty({ title, note }: { title: string; note: string }) {
  return (
    <div className="mt-10 rounded-3xl border-2 border-dashed border-ink/20 p-12 text-center">
      <p className="font-poster text-4xl uppercase">{title}</p>
      <p className="scrawl mt-3 -rotate-2 text-sm">{note}</p>
      <Scribble kind="squiggle" className="mx-auto mt-4 h-4 w-28 text-olive" delay={400} />
    </div>
  );
}
