export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl animate-rise">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag className={Tag === "h1" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"}>{title}</Tag>
      {intro && <p className="mt-4 font-serif text-lg text-muted italic">{intro}</p>}
    </div>
  );
}
