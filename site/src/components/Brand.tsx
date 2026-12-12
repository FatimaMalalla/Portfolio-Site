import Link from "next/link";
import { SITE } from "@/lib/site";

/** Signature wordmark: Montserrat Alternates with an olive full stop. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-baseline font-brand text-xl font-semibold tracking-tight italic ${className}`}
    >
      <span className="transition duration-300 group-hover:-rotate-2 group-hover:text-olive">{SITE.name}</span>
      <span className="text-olive transition duration-300 group-hover:translate-x-1 group-hover:scale-150">.</span>
    </Link>
  );
}
