"use client";

/** Submit button that asks for confirmation first. */
export function ConfirmButton({ message, children }: { message: string; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className="btn px-3! py-1.5! text-muted hover:bg-ink/10 hover:text-sand hover:line-through"
    >
      {children}
    </button>
  );
}
