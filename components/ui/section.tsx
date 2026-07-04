import { cn } from "@/lib/utils";

export function Section({ eyebrow, title, children, className }: { eyebrow?: string; title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8", className)}>
      {eyebrow || title ? (
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow ? <p className="font-mono text-sm font-bold uppercase tracking-[0.24em] text-primary">{eyebrow}</p> : null}
          {title ? <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">{title}</h2> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
