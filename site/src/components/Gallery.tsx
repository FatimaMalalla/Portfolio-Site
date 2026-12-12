"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ImageRef } from "@/lib/types";
import { Media } from "./Media";

/** Image grid with a keyboard-accessible lightbox. */
export function Gallery({ images }: { images: ImageRef[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) =>
      setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  if (images.length === 0) return null;
  const current = index === null ? null : images[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.url + i}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg bg-surface ring-1 ring-sage/40"
              aria-label={`Open image ${i + 1}: ${img.alt}`}
            >
              <Media
                src={img.url}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-deep/95 p-0 text-ink backdrop:bg-deep/80"
        aria-label="Image viewer"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 font-soft text-sm">
              <span>
                {index! + 1} / {images.length}
              </span>
              <button type="button" onClick={close} className="btn text-ink hover:bg-ink/10">
                Close ✕
              </button>
            </div>
            <div className="relative flex-1">
              <Media src={current.url} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button type="button" onClick={() => step(-1)} className="btn text-ink hover:bg-ink/10" aria-label="Previous image">
                ← Prev
              </button>
              <p className="text-center font-serif text-sm text-ink/80 italic">{current.alt}</p>
              <button type="button" onClick={() => step(1)} className="btn text-ink hover:bg-ink/10" aria-label="Next image">
                Next →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
