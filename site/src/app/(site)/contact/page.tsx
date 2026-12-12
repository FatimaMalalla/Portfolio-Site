import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BgWord, Letters, PageTransition, Scribble } from "@/components/Motion";
import { getProfile } from "@/lib/content";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

type Vars = CSSProperties & Record<`--${string}`, string>;

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-24">
        <BgWord word="hi" className="-top-[6vw] -right-[2vw] text-[40vw] text-olive/[0.06]" />
        <div className="container-page relative pt-10 sm:pt-14">
          <p className="eyebrow animate-rise">Contact · the encore</p>
          <h1 className="mt-6 text-[clamp(4.5rem,16vw,15rem)] leading-[0.82]">
            <Letters text="Say" />
            <br />
            <span className="relative inline-block text-olive">
              <Letters text="hello." delay={180} />
              <Scribble kind="underline" className="absolute -bottom-[0.06em] left-0 h-[0.18em] w-full text-sand" delay={1100} />
            </span>
          </h1>
        </div>

        <div className="container-page relative mt-16 grid gap-16 lg:grid-cols-[1fr_1.25fr]">
          <div className="animate-rise space-y-10 [animation-delay:500ms]">
            <p className="max-w-md font-display text-3xl leading-snug italic">
              A project, a role, a commission, or just a hello.{" "}
              <span className="text-olive">My inbox is open.</span>
            </p>

            {profile.email && (
              <div>
                <p className="eyebrow">Write directly</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 inline-block font-poster text-[clamp(1.8rem,3.5vw,3rem)] break-all uppercase underline decoration-olive decoration-4 underline-offset-8 transition hover:text-olive"
                >
                  {profile.email}
                </a>
              </div>
            )}

            {profile.socials.length > 0 && (
              <div>
                <p className="eyebrow">Or find me on</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {profile.socials.map((s, i) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sticker transition hover:scale-110 hover:bg-ink"
                        style={{ "--tilt": `${i % 2 ? 3 : -3}deg` } as Vars}
                      >
                        {s.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="scrawl -rotate-3 text-lg">I usually reply within a few days ✌</p>
          </div>

          {/* Notebook-page form */}
          <div className="relative animate-rise [animation-delay:650ms]">
            <div
              className="tape lined relative rounded-sm bg-surface p-7 shadow-[0_30px_60px_-20px_rgb(0_0_0_/_0.8)] sm:p-10"
              style={{ rotate: "1deg", "--tape-tilt": "-4deg" } as Vars}
            >
              <span aria-hidden className="absolute top-0 bottom-0 left-5 w-px bg-olive/40 sm:left-7" />
              <p className="font-poster text-3xl tracking-wide uppercase">Leave a note</p>
              <p className="scrawl mb-8 text-sm">fill it in, I&apos;ll read it all</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
