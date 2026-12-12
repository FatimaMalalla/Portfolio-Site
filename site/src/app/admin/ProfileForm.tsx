"use client";

import { startTransition, useActionState, useState } from "react";
import type { Profile } from "@/lib/types";
import { saveProfile, type FormState } from "./actions";
import { FormBlock, Notice } from "./AdminUI";
import { Field, SaveBar } from "./ItemForm";
import { SingleUpload, UPLOAD_WAIT_MESSAGE, uploadsInProgress } from "./UploadFields";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProfile, {});
  const [waiting, setWaiting] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (uploadsInProgress(e.currentTarget)) return setWaiting(true);
        setWaiting(false);
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="mt-10 max-w-4xl space-y-8"
    >
      <FormBlock n={1} title="Who you are" note="the headline act">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name">
            <input name="name" defaultValue={profile.name} className="field font-brand text-base! font-semibold italic" />
          </Field>
          <Field label="Tagline">
            <input name="tagline" defaultValue={profile.tagline} className="field" />
          </Field>
        </div>
        <Field label="Home page intro" hint="The line or two under your name on the home page.">
          <textarea name="intro" rows={2} defaultValue={profile.intro} className="field font-display text-base! italic" />
        </Field>
        <Field label="Bio (About page)" hint="Leave a blank line between paragraphs.">
          <textarea name="bio" rows={8} defaultValue={profile.bio} className="field font-serif text-base! leading-relaxed" />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Public email">
            <input name="email" type="email" defaultValue={profile.email} className="field" />
          </Field>
          <Field label="Location">
            <input name="location" defaultValue={profile.location} className="field" />
          </Field>
        </div>
      </FormBlock>

      <FormBlock n={2} title="Photo & résumé" note="say cheese">
        <SingleUpload name="avatar" label="Portrait photo" folder="profile" initialUrl={profile.avatar_url} withAlt={false} />
        <SingleUpload
          name="resume"
          label="Résumé (PDF)"
          folder="profile"
          initialUrl={profile.resume_url}
          withAlt={false}
          accept="application/pdf"
        />
      </FormBlock>

      <FormBlock n={3} title="Skills & links" note="the stickers on your case">
        <Field label="Skills" hint="Separate with commas.">
          <input name="skills" defaultValue={profile.skills.join(", ")} className="field" />
        </Field>
        <Field label="Tools & materials" hint="Separate with commas.">
          <input name="tools" defaultValue={profile.tools.join(", ")} className="field" />
        </Field>
        <Field label="Social links" hint="One per line: Label | https://link">
          <textarea
            name="socials"
            rows={5}
            defaultValue={profile.socials.map((s) => `${s.label} | ${s.url}`).join("\n")}
            className="field font-mono text-xs"
          />
        </Field>
      </FormBlock>

      <SaveBar>
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Saving…" : "Save profile"}
        </button>
        {waiting ? <Notice tone="error">{UPLOAD_WAIT_MESSAGE}</Notice> : state.error && <Notice tone="error">{state.error}</Notice>}
        {state.ok && <Notice tone="ok">{state.ok}</Notice>}
      </SaveBar>
    </form>
  );
}
