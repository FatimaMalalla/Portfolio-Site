import Link from "next/link";
import type { CSSProperties } from "react";
import { Brand } from "@/components/Brand";
import { Letters } from "@/components/Motion";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const STEPS: React.ReactNode[] = [
  <>Create a free project at supabase.com.</>,
  <>
    In <b>SQL Editor</b>, run the file <code className="tag">supabase/schema.sql</code> from this repo.
  </>,
  <>
    In <b>Authentication → Sign In / Providers</b>, turn <b>off</b> “Allow new users to sign up”.
  </>,
  <>
    In <b>Authentication → Users</b>, click <b>Add user</b> and create your own account.
  </>,
  <>Run the last statement in schema.sql with your email to make yourself the admin.</>,
  <>
    Copy <code className="tag">.env.example</code> to <code className="tag">.env.local</code>, paste your project URL
    and publishable key, then restart the dev server.
  </>,
];

export default function SetupPage() {
  return (
    <div className="paper flex flex-1 items-center justify-center px-5 py-16">
      <div
        className="tape lined relative w-full max-w-2xl animate-rise rounded-sm bg-surface p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0_/_0.9)] sm:p-12"
        style={{ rotate: "0.75deg", "--tape-tilt": "-3deg" } as CSSProperties}
      >
        <Brand className="text-xl" />
        <p className="eyebrow mt-8">Soundcheck</p>
        <h1 className="mt-3 text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.85]">
          <Letters text="Plug in the" />
          <br />
          <span className="text-olive">
            <Letters text="database" delay={600} />
          </span>
        </h1>

        {isSupabaseConfigured ? (
          <p className="mt-6 font-display text-xl italic">
            Supabase is connected.{" "}
            <Link href="/admin/login" className="text-olive underline underline-offset-4">
              Sign in →
            </Link>
          </p>
        ) : (
          <>
            <p className="mt-5 max-w-lg font-display text-lg leading-snug text-ink/85 italic">
              The admin area needs a free Supabase project to store your projects, artwork and uploads. Until
              then, the public site shows placeholder content.
            </p>
            <ol className="mt-8 space-y-4">
              {STEPS.map((step, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed">
                  <span className="w-9 shrink-0 font-poster text-3xl leading-none text-olive/70 outline-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <p className="scrawl mt-8 -rotate-2 text-sm">full instructions are in the README ✌</p>
          </>
        )}
      </div>
    </div>
  );
}
