import Link from "next/link";
import type { CSSProperties } from "react";
import { Brand } from "@/components/Brand";
import { Letters, Scribble } from "@/components/Motion";

export default function NotFound() {
  return (
    <div className="paper relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <Brand className="text-2xl" />
      <h1 className="relative mt-10 text-[clamp(8rem,30vw,22rem)] leading-[0.8]">
        <Letters text="404" />
        <span
          className="sticker absolute top-[10%] -right-6 animate-pop text-xl [animation-delay:600ms]"
          style={{ "--tilt": "12deg" } as CSSProperties}
        >
          off the record
        </span>
      </h1>
      <p className="mt-6 font-display text-2xl italic">This page wandered out of the sketchbook.</p>
      <Scribble kind="squiggle" className="mt-4 h-5 w-40 text-olive" delay={900} />
      <Link href="/" className="btn-primary mt-10">
        Back to the start
      </Link>
    </div>
  );
}
