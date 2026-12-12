"use client";

import { useState } from "react";
import { Media } from "@/components/Media";
import type { ImageRef } from "@/lib/types";
import { uploadFile } from "./upload";

/** True while any upload field inside the form is still sending a file. */
export function uploadsInProgress(form: HTMLFormElement) {
  return form.querySelector("[data-uploading]") !== null;
}

export const UPLOAD_WAIT_MESSAGE = "Hang on, images are still uploading. Save again once they're done.";

/** One image (or file) with an upload button. Submits `${name}_url` and optionally `${name}_alt`. */
export function SingleUpload({
  name,
  label,
  folder,
  initialUrl,
  initialAlt,
  withAlt = true,
  accept = "image/*",
}: {
  name: string;
  label: string;
  folder: string;
  initialUrl: string | null;
  initialAlt?: string;
  withAlt?: boolean;
  accept?: string;
}) {
  const [url, setUrl] = useState(initialUrl ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isImage = accept.startsWith("image");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      setUrl(await uploadFile(file, folder));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <fieldset
      data-uploading={busy || undefined}
      className="rounded-xl border-2 border-dashed border-ink/15 p-4 transition hover:border-olive/50"
    >
      <legend className="label px-2">{label}</legend>
      <input type="hidden" name={`${name}_url`} value={url} />
      <div className="flex flex-wrap items-start gap-4">
        {isImage ? (
          <div className="relative h-28 w-40 shrink-0 -rotate-2 overflow-hidden rounded-sm bg-surface shadow-lg ring-4 ring-ink">
            <Media src={url || null} alt="" fill sizes="160px" className="object-cover" />
          </div>
        ) : (
          url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="tag">
              Current file ↗
            </a>
          )
        )}
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <label className={`btn-ghost cursor-pointer ${busy ? "pointer-events-none opacity-50" : ""}`}>
              {busy ? "Uploading…" : url ? "Replace" : "Upload"}
              <input type="file" accept={accept} className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
            {url && (
              <button type="button" onClick={() => setUrl("")} className="btn text-muted hover:bg-ink/5">
                Remove
              </button>
            )}
          </div>
          {withAlt && (
            <input
              name={`${name}_alt`}
              defaultValue={initialAlt}
              placeholder="Alt text: describe the image for screen readers"
              className="field"
            />
          )}
          {error && <p role="alert" className="text-sm text-sand">✕ {error}</p>}
        </div>
      </div>
    </fieldset>
  );
}

/** A list of gallery images, each with alt text. Submits JSON in `images`. */
export function GalleryUpload({ folder, initial }: { folder: string; initial: ImageRef[] }) {
  const [images, setImages] = useState<ImageRef[]>(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files) return;
    setError("");
    const list = Array.from(files);
    setBusy(list.length);
    for (const file of list) {
      try {
        const url = await uploadFile(file, folder);
        setImages((prev) => [...prev, { url, alt: "" }]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
      }
      setBusy((n) => n - 1);
    }
  }

  const update = (i: number, patch: Partial<ImageRef>) =>
    setImages((prev) => prev.map((img, j) => (j === i ? { ...img, ...patch } : img)));
  const move = (i: number, d: number) =>
    setImages((prev) => {
      const next = [...prev];
      const j = i + d;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  return (
    <fieldset
      data-uploading={busy > 0 || undefined}
      className="rounded-xl border-2 border-dashed border-ink/15 p-4 transition hover:border-olive/50"
    >
      <legend className="label px-2">Gallery images</legend>
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      {images.length > 0 && (
        <ul className="mb-4 space-y-3">
          {images.map((img, i) => (
            <li key={img.url} className="flex items-center gap-3">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm bg-surface ring-2 ring-ink/80">
                <Media src={img.url} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <input
                value={img.alt}
                onChange={(e) => update(i, { alt: e.target.value })}
                placeholder="Alt text (required)"
                className="field"
                aria-label={`Alt text for image ${i + 1}`}
              />
              <div className="flex shrink-0 gap-1">
                <button type="button" onClick={() => move(i, -1)} className="btn px-2! py-1! hover:bg-ink/10" aria-label="Move up">
                  ↑
                </button>
                <button type="button" onClick={() => move(i, 1)} className="btn px-2! py-1! hover:bg-ink/10" aria-label="Move down">
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => setImages((prev) => prev.filter((_, j) => j !== i))}
                  className="btn px-2! py-1! text-muted"
                  aria-label="Remove image"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className={`btn-ghost cursor-pointer ${busy ? "pointer-events-none opacity-50" : ""}`}>
        {busy ? `Uploading ${busy}…` : "+ Add images"}
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} />
      </label>
      {error && <p role="alert" className="mt-2 text-sm text-sand">✕ {error}</p>}
    </fieldset>
  );
}
