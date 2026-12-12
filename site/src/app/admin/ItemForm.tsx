"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { SECTIONS } from "@/lib/site";
import type { Item, SectionKey } from "@/lib/types";
import { saveItem, type FormState } from "./actions";
import { FormBlock, Notice } from "./AdminUI";
import { GalleryUpload, SingleUpload, UPLOAD_WAIT_MESSAGE, uploadsInProgress } from "./UploadFields";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block font-display text-sm text-muted italic">{hint}</span>}
    </label>
  );
}

/** Sticky bar at the bottom of long forms, so Save is always in reach. */
export function SaveBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-5 flex flex-wrap items-center gap-3 border-t border-ink/10 bg-bg/85 px-5 py-4 backdrop-blur md:-mx-10 md:px-10 lg:-mx-14 lg:px-14">
      {children}
    </div>
  );
}

function Toggle({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 font-sans text-sm font-semibold">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 rounded-full bg-deep ring-1 ring-ink/20 transition peer-checked:bg-olive peer-focus-visible:ring-2 peer-focus-visible:ring-olive after:absolute after:top-1 after:left-1 after:h-4 after:w-4 after:rounded-full after:bg-ink after:transition-transform after:duration-300 after:ease-[var(--ease-bounce)] peer-checked:after:translate-x-5 peer-checked:after:bg-coal"
      />
      {label}
    </label>
  );
}

export function ItemForm({ item, defaultCategory }: { item?: Item; defaultCategory: SectionKey }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveItem, {});
  const [category, setCategory] = useState<SectionKey>(item?.category ?? defaultCategory);
  const isArt = category === "sketchbook" || category === "paintings";
  const [waiting, setWaiting] = useState(false);

  return (
    <form
      // Submit manually so React doesn't clear the form when there's a validation error.
      onSubmit={(e) => {
        e.preventDefault();
        // Saving mid-upload would store the list without the files still on their way.
        if (uploadsInProgress(e.currentTarget)) return setWaiting(true);
        setWaiting(false);
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="mt-10 max-w-4xl space-y-8"
    >
      {item && <input type="hidden" name="id" value={item.id} />}

      <FormBlock n={1} title="The basics" note="what is it?">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Section">
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as SectionKey)}
              className="field"
            >
              {SECTIONS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Year">
            <input name="year" type="number" min={1900} max={2100} defaultValue={item?.year ?? ""} className="field" />
          </Field>
        </div>
        <Field label="Title">
          <input name="title" required defaultValue={item?.title} className="field font-poster text-xl! tracking-wide uppercase" />
        </Field>
        <Field label="URL name" hint="Leave blank to make one from the title. Lowercase letters, numbers and dashes.">
          <input name="slug" defaultValue={item?.slug} placeholder="my-project" className="field font-mono" />
        </Field>
      </FormBlock>

      <FormBlock n={2} title="The story" note="tell it your way">
        <Field label="Short summary" hint="One or two sentences, shown on cards.">
          <textarea name="summary" rows={2} defaultValue={item?.summary} className="field font-display text-base! italic" />
        </Field>
        <Field
          label={isArt ? "Story behind the piece" : "Full description / case study"}
          hint="Leave a blank line between paragraphs."
        >
          <textarea name="body" rows={10} defaultValue={item?.body} className="field font-serif text-base! leading-relaxed" />
        </Field>
      </FormBlock>

      <FormBlock n={3} title="Pictures" note="alt text on every one, please">
        <SingleUpload
          name="cover"
          label={isArt ? "Artwork image" : "Cover image"}
          folder={category}
          initialUrl={item?.cover_url ?? null}
          initialAlt={item?.cover_alt}
        />
        <GalleryUpload folder={category} initial={item?.images ?? []} />
      </FormBlock>

      <FormBlock n={4} title="Liner notes" note={isArt ? "the paint & paper" : "the nerdy bits"}>
        {isArt ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Medium">
              <input name="medium" defaultValue={item?.medium} placeholder="Watercolour on paper" className="field" />
            </Field>
            <Field label="Size">
              <input name="dimensions" defaultValue={item?.dimensions} placeholder="30 × 40 cm" className="field" />
            </Field>
          </div>
        ) : (
          <>
            <Field label="Your role">
              <input name="role" defaultValue={item?.role} placeholder="Full-stack developer" className="field" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Live site URL">
                <input name="live_url" type="url" defaultValue={item?.live_url} className="field" />
              </Field>
              <Field label="Source code URL">
                <input name="repo_url" type="url" defaultValue={item?.repo_url} className="field" />
              </Field>
              <Field label="Figma URL">
                <input name="figma_url" type="url" defaultValue={item?.figma_url} className="field" />
              </Field>
            </div>
          </>
        )}
        <Field label="Tags" hint="Separate with commas, e.g. React, Figma, Ink">
          <input name="tags" defaultValue={item?.tags.join(", ")} className="field" />
        </Field>
      </FormBlock>

      <FormBlock n={5} title="On stage?" note="drafts stay hidden">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
          <Toggle name="published" label="Published (visible on the site)" defaultChecked={item?.published ?? true} />
          <Toggle name="featured" label="Feature on the home page" defaultChecked={item?.featured} />
          <label className="flex items-center gap-3 font-sans text-sm font-semibold">
            Order
            <input name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} className="field w-20!" />
          </label>
        </div>
      </FormBlock>

      <SaveBar>
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Saving…" : item ? "Save changes" : "Create it ✦"}
        </button>
        <Link href={`/admin?category=${category}`} className="btn-ghost">
          Cancel
        </Link>
        {waiting ? <Notice tone="error">{UPLOAD_WAIT_MESSAGE}</Notice> : state.error && <Notice tone="error">{state.error}</Notice>}
      </SaveBar>
    </form>
  );
}
