import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin";
import { normalizeItem } from "@/lib/content";
import { getSection } from "@/lib/site";
import { AdminTitle } from "../../../AdminUI";
import { ItemForm } from "../../../ItemForm";

export default function EditItemPage(props: PageProps<"/admin/items/[id]">) {
  return (
    <Suspense fallback={<p className="scrawl text-sm">finding it…</p>}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/admin/items/[id]">["params"] }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data } = await supabase.from("items").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const item = normalizeItem(data);
  const section = getSection(item.category);

  return (
    <div>
      <Link
        href={`/admin?category=${item.category}`}
        className="font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase hover:text-olive"
      >
        ← {section?.label ?? "Back"}
      </Link>
      <div className="mt-4">
        <AdminTitle
          eyebrow={`Editing · ${item.published ? "live on the site" : "draft"}`}
          title={item.title}
          note="tweak away, it saves straight to the site"
        >
          {item.published && (
            <Link href={`/${item.category}/${item.slug}`} target="_blank" className="btn-ghost">
              View on site ↗
            </Link>
          )}
        </AdminTitle>
      </div>
      <ItemForm item={item} defaultCategory={item.category} />
    </div>
  );
}
