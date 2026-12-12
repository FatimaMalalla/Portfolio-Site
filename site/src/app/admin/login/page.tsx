import { Suspense, type CSSProperties } from "react";
import { Brand } from "@/components/Brand";
import { BgWord, Letters, Scribble } from "@/components/Motion";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="paper relative flex flex-1 items-center justify-center overflow-hidden px-5 py-16">
      <BgWord word="crew" className="top-[12%] -left-[3vw] text-[38vw] text-ink/[0.035]" />

      {/* Backstage-pass ticket */}
      <div
        className="relative w-full max-w-md animate-rise rounded-2xl border-2 border-dashed border-olive/50 bg-surface p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0_/_0.9)] sm:p-10"
        style={{ rotate: "-1.5deg" } as CSSProperties}
      >
        <span className="absolute top-[38%] -left-3.5 h-7 w-7 rounded-full bg-bg" aria-hidden />
        <span className="absolute top-[38%] -right-3.5 h-7 w-7 rounded-full bg-bg" aria-hidden />

        <div className="flex items-start justify-between gap-4">
          <Brand className="text-xl" />
          <span className="sticker text-xs" style={{ "--tilt": "8deg" } as CSSProperties}>
            admit one
          </span>
        </div>

        <h1 className="mt-8 text-6xl leading-[0.85]">
          <Letters text="Backstage" delay={200} />
          <br />
          <span className="text-olive">
            <Letters text="pass" delay={700} />
          </span>
        </h1>
        <div className="mt-2 flex items-center gap-3">
          <p className="scrawl -rotate-2 text-sm">crew only, that means you</p>
          <Scribble kind="arrow" className="h-6 w-10 text-olive" delay={1300} />
        </div>

        <div className="mt-8 border-t-2 border-dashed border-ink/15 pt-6">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
