import { Fragment, ViewTransition, type CSSProperties, type ReactNode } from "react";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Gentle, repeatable "random" tilt for collage items, based on their position. */
export function tiltFor(index: number, amount = 1) {
  const tilts = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5];
  return `${tilts[index % tilts.length] * amount}deg`;
}

/** Text that springs in letter by letter. Screen readers get the whole word. */
export function Letters({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span aria-label={text} role="text" className={className}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="letter"
          style={{ "--i": i, "--d": `${delay}ms` } as Vars}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Endless scrolling band of words (decorative). */
export function Marquee({
  items,
  className = "",
  reverse = false,
  speed = 32,
  separator = "✦",
}: {
  items: ReactNode[];
  className?: string;
  reverse?: boolean;
  speed?: number;
  separator?: ReactNode;
}) {
  const run = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className="px-6 whitespace-nowrap">{item}</span>
          <span className="px-2 opacity-70">{separator}</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div aria-hidden className={`marquee-wrap overflow-hidden ${className}`}>
      <div className="marquee" data-reverse={reverse || undefined} style={{ "--speed": `${speed}s` } as Vars}>
        {run("a")}
        {run("b")}
        {run("c")}
        {run("d")}
      </div>
    </div>
  );
}

const SCRIBBLES = {
  underline: { box: "0 0 200 24", d: ["M3 15 C 40 5, 80 21, 120 11 S 180 5, 197 13"] },
  circle: {
    box: "0 0 220 90",
    d: ["M120 10 C 50 4, 6 26, 12 50 C 18 76, 90 88, 150 80 C 200 72, 220 50, 206 30 C 192 10, 140 2, 70 14"],
  },
  arrow: { box: "0 0 110 90", d: ["M6 8 C 46 2, 86 30, 94 76", "M76 62 L95 80 L104 56"] },
  star: {
    box: "0 0 100 100",
    d: ["M50 6 L60 38 L94 39 L66 59 L77 93 L50 72 L23 93 L34 59 L6 39 L40 38 Z"],
  },
  squiggle: { box: "0 0 124 24", d: ["M3 12 Q 13 2, 23 12 T 43 12 T 63 12 T 83 12 T 103 12 T 121 12"] },
  sparkle: { box: "0 0 60 60", d: ["M30 4 L30 56", "M4 30 L56 30", "M12 12 L48 48", "M48 12 L12 48"] },
} as const;

/** Hand-drawn doodle that draws itself on load (or as it scrolls into view). */
export function Scribble({
  kind,
  className = "",
  delay = 400,
  mode = "load",
  strokeWidth = 3,
}: {
  kind: keyof typeof SCRIBBLES;
  className?: string;
  delay?: number;
  /** load: draws on page load · view: draws as it scrolls in · still: already drawn */
  mode?: "load" | "view" | "still";
  strokeWidth?: number;
}) {
  const s = SCRIBBLES[kind];
  return (
    <svg
      aria-hidden
      viewBox={s.box}
      fill="none"
      className={`${mode === "view" ? "draw-on-view" : mode === "load" ? "draw" : ""} pointer-events-none ${className}`}
      style={{ "--d": `${delay}ms` } as Vars}
    >
      {s.d.map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Slowly rotating circle of text, like a record label. */
export function SpinBadge({ text, className = "", children }: { text: string; className?: string; children?: ReactNode }) {
  const id = `spin-${text.replace(/[^a-z]/gi, "").slice(0, 12)}`;
  return (
    <div aria-hidden className={`grid place-items-center ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-sans text-[14px] font-bold tracking-[0.2em] uppercase">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Giant hollow word sitting behind a section (decorative). */
export function BgWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`parallax-slow pointer-events-none absolute font-poster leading-none whitespace-nowrap uppercase outline-text select-none ${className}`}
    >
      {word}
    </span>
  );
}

/** Wrap each page so navigating animates the old page out and the new one in. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** Shared-element morph: same name on a thumbnail and its detail image. */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
