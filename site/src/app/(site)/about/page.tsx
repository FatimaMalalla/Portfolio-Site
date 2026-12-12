import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Media } from "@/components/Media";
import { BgWord, Letters, Marquee, PageTransition, Scribble, tiltFor } from "@/components/Motion";
import { Prose } from "@/components/Prose";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

type Vars = CSSProperties & Record<`--${string}`, string>;

const STICKER_COLOURS = ["bg-olive text-coal", "bg-ink text-coal", "bg-sand text-coal", "bg-surface text-ink ring-1 ring-olive/50"];

export default async function AboutPage() {
  const profile = await getProfile();
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <PageTransition>
      <section className="relative overflow-hidden">
        <BgWord word="about" className="-top-[3vw] -left-[3vw] text-[27vw] text-ink/[0.04]" />
        <div className="container-page relative pt-10 sm:pt-14">
          <p className="eyebrow animate-rise">About · the person behind it</p>
          <h1 className="mt-6 text-[clamp(4.5rem,15vw,14rem)] leading-[0.82]">
            <Letters text="Hi" />{" "}
            <span className="font-display text-olive normal-case italic">
              <Letters text="again." delay={150} />
            </span>
          </h1>
        </div>

        <div className="container-page relative grid gap-16 pt-14 pb-24 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20">
          {/* Taped portrait */}
          <div className="relative animate-rise [animation-delay:400ms]">
            <figure className="tape polaroid" style={{ "--tilt": "-3deg", "--tape-tilt": "4deg" } as Vars}>
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Media
                  src={profile.avatar_url}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  loading="eager"
                  sizes="380px"
                  className="object-cover"
                />
                {!profile.avatar_url && (
                  <span className="absolute inset-0 grid place-items-center font-brand text-8xl font-extrabold text-taupe/70 italic">
                    {initials}
                  </span>
                )}
              </div>
              <figcaption className="absolute right-3 bottom-2.5 left-3 font-scrawl text-sm text-coal">
                me, probably drawing
              </figcaption>
            </figure>
            <span className="sticker absolute top-[44%] -right-3 animate-wobble text-base" style={{ "--tilt": "8deg" } as Vars}>
              {profile.location || "hello"}
            </span>

            <div className="mt-14 flex flex-col gap-3">
              {profile.resume_url && (
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Download résumé ↓
                </a>
              )}
              <Link href="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>
          </div>

          {/* Words */}
          <div className="animate-rise [animation-delay:550ms]">
            <p className="font-brand text-4xl font-extrabold tracking-tight italic sm:text-5xl">{profile.name}</p>
            <p className="mt-3 flex flex-wrap items-center gap-3 font-display text-2xl text-olive italic">
              {profile.tagline}
              <Scribble kind="star" className="h-7 w-7 text-sand" delay={1200} />
            </p>

            <Prose
              text={profile.bio}
              className="mt-10 max-w-2xl font-serif text-lg first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-poster first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-olive"
            />

            {profile.skills.length > 0 && (
              <section className="reveal mt-16">
                <h2 className="text-5xl">
                  What I&apos;m <span className="font-scrawl text-[0.55em] text-sand normal-case">good at</span>
                </h2>
                <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-4">
                  {profile.skills.map((s, i) => (
                    <li
                      key={s}
                      className={`sticker text-base transition hover:scale-110 hover:rotate-0! ${STICKER_COLOURS[i % STICKER_COLOURS.length]}`}
                      style={{ "--tilt": tiltFor(i, 1.3) } as Vars}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {profile.socials.length > 0 && (
              <section className="reveal mt-16">
                <h2 className="text-5xl">
                  Find me <span className="font-display text-olive normal-case italic">elsewhere</span>
                </h2>
                <ul className="mt-6 border-t border-ink/15">
                  {profile.socials.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border-b border-ink/15 py-4 font-poster text-3xl uppercase transition hover:pl-3 hover:text-olive sm:text-4xl"
                      >
                        {s.label}
                        <span className="text-2xl transition duration-300 group-hover:rotate-45">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </section>

      {profile.tools.length > 0 && (
        <div className="relative overflow-hidden pb-24">
          <p className="container-page eyebrow mb-6">Tools &amp; materials</p>
          <div className="-mx-[5vw]">
            <Marquee
              className="-rotate-2 bg-olive py-4 font-poster text-4xl tracking-wide text-coal uppercase"
              items={profile.tools}
              speed={36}
            />
          </div>
        </div>
      )}
    </PageTransition>
  );
}
