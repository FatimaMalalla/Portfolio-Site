import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { Media } from "@/components/Media";
import { tiltFor } from "@/components/Motion";
import { requireAdmin } from "@/lib/admin";
import { normalizeItem } from "@/lib/content";
import { getSection, SECTIONS } from "@/lib/site";
import { deleteItem, togglePublished } from "../actions";
import { AdminTitle, Empty, Notice } from "../AdminUI";
import { ConfirmButton } from "../ConfirmButton";

type Vars = CSSProperties & Record<`--${string}`, string>;

export default function AdminHome(props: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="scrawl text-sm">tuning up…</p>}>
      <Content searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const section = getSection(String(sp.category ?? ""));
  const saved = typeof sp.saved === "string" ? sp.saved : null;

  let query = supabase.from("items").select("*").order("category").order("sort_order").order("created_at", { ascending: false });
  if (section) query = query.eq("category", section.key);
  const { data, error } = await query;
  const items = (data ?? []).map(normalizeItem);
  const live = items.filter((i) => i.published).length;

  return (
    <div>
      <AdminTitle
        eyebrow={`Setlist · ${items.length} pieces · ${live} live · ${items.length - live} drafts`}
        title={section?.label ?? "All content"}
        note={section ? section.blurb : "everything you've made, in one place"}
      >
        {(section ? [section] : SECTIONS).map((s, i) => (
          <Link
            key={s.key}
            href={`/admin/items/new?category=${s.key}`}
            className={i === 0 ? "btn-primary" : "btn-ghost"}
          >
            + New {s.short.toLowerCase().replace(/s$/, "")}
          </Link>
        ))}
      </AdminTitle>

      <div className="mt-6 flex flex-wrap gap-3">
        {saved && <Notice tone="ok">Saved “{saved}”</Notice>}
        {error && <Notice tone="error">Could not load items: {error.message}</Notice>}
      </div>

      {items.length === 0 ? (
        <Empty title="Nothing here yet" note="hit a “New” button and add your first piece" />
      ) : (
        <ol className="mt-8 border-t border-ink/10">
          {items.map((item, i) => (
            <li
              key={item.id}
              className="group flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-ink/10 py-4 transition hover:bg-ink/[0.03] sm:flex-nowrap sm:px-2"
            >
              <span className="w-10 shrink-0 font-poster text-4xl leading-none text-olive/60 outline-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md bg-surface ring-1 ring-ink/10 transition duration-500 [rotate:var(--tilt)] group-hover:rotate-0!"
                style={{ "--tilt": tiltFor(i, 1.5) } as Vars}
              >
                <Media src={item.cover_url} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1 basis-48">
                <Link
                  href={`/admin/items/${item.id}`}
                  className="font-poster text-2xl tracking-wide uppercase transition hover:text-olive"
                >
                  {item.title}
                </Link>
                <p className="truncate font-display text-sm text-muted italic">
                  {getSection(item.category)?.label} · /{item.category}/{item.slug}
                  {item.year && ` · ${item.year}`}
                </p>
              </div>
              {item.featured && (
                <span className="sticker shrink-0 text-xs" style={{ "--tilt": "4deg" } as Vars}>
                  ★ featured
                </span>
              )}
              <form action={togglePublished}>
                <input type="hidden" name="id" value={item.id} />
                <input type="hidden" name="published" value={String(item.published)} />
                <button
                  type="submit"
                  className={`tag cursor-pointer gap-1.5 transition hover:border-olive ${item.published ? "" : "border-dashed text-muted!"}`}
                  title="Click to switch between published and draft"
                >
                  <span
                    aria-hidden
                    className={`h-1.5 w-1.5 rounded-full ${item.published ? "bg-olive" : "bg-muted/50"}`}
                  />
                  {item.published ? "Live" : "Draft"}
                </button>
              </form>
              <div className="flex shrink-0 gap-1">
                <Link href={`/admin/items/${item.id}`} className="btn-ghost px-4! py-1.5!">
                  Edit
                </Link>
                <form action={deleteItem}>
                  <input type="hidden" name="id" value={item.id} />
                  <ConfirmButton message={`Delete “${item.title}”? This cannot be undone.`}>Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
