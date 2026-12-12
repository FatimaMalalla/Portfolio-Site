import { Suspense, type CSSProperties } from "react";
import { tiltFor } from "@/components/Motion";
import { requireAdmin } from "@/lib/admin";
import type { Message } from "@/lib/types";
import { deleteMessage } from "../../actions";
import { AdminTitle, Empty } from "../../AdminUI";
import { ConfirmButton } from "../../ConfirmButton";

type Vars = CSSProperties & Record<`--${string}`, string>;

export default function MessagesPage() {
  return (
    <Suspense fallback={<p className="scrawl text-sm">checking the mailbox…</p>}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false });
  const messages = (data ?? []) as Message[];

  return (
    <div>
      <AdminTitle
        eyebrow={`Fan mail · ${messages.length} ${messages.length === 1 ? "note" : "notes"}`}
        title="Messages"
        note="notes people left on the contact page"
      />
      {messages.length === 0 ? (
        <Empty title="No notes yet" note="they'll show up here when someone says hi" />
      ) : (
        <ul className="mt-10 grid max-w-5xl gap-8 lg:grid-cols-2">
          {messages.map((m, i) => (
            <li
              key={m.id}
              className="tape lined relative rounded-sm bg-surface p-6 pt-8 shadow-[0_20px_40px_-20px_rgb(0_0_0_/_0.8)] transition duration-500 [rotate:var(--tilt)] hover:rotate-0!"
              style={{ "--tilt": tiltFor(i, 0.8), "--tape-tilt": tiltFor(i + 1, 3) } as Vars}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-poster text-2xl tracking-wide uppercase">{m.name}</p>
                <time className="font-display text-sm text-muted italic" dateTime={m.created_at}>
                  {new Date(m.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                </time>
              </div>
              <a href={`mailto:${m.email}`} className="text-sm text-olive underline underline-offset-4">
                {m.email}
              </a>
              <p className="mt-4 font-serif text-base leading-relaxed whitespace-pre-wrap">{m.message}</p>
              <div className="mt-5 flex gap-2">
                <a
                  href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message")}`}
                  className="btn-ghost px-4! py-1.5!"
                >
                  Reply ↗
                </a>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message="Delete this message? This cannot be undone.">Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
