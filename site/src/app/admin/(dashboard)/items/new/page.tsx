import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin";
import { getSection } from "@/lib/site";
import { AdminTitle } from "../../../AdminUI";
import { ItemForm } from "../../../ItemForm";

export default function NewItemPage(props: PageProps<"/admin/items/new">) {
  return (
    <Suspense fallback={<p className="scrawl text-sm">sharpening pencils…</p>}>
      <Content searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/admin/items/new">["searchParams"] }) {
  await requireAdmin();
  const section = getSection(String((await searchParams).category ?? "")) ?? getSection("software")!;

  return (
    <div>
      <Link
        href={`/admin?category=${section.key}`}
        className="font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase hover:text-olive"
      >
        ← {section.label}
      </Link>
      <div className="mt-4">
        <AdminTitle eyebrow={`New track · ${section.label}`} title="Something new" note="fresh out of the studio ✦" />
      </div>
      <ItemForm defaultCategory={section.key} />
    </div>
  );
}
