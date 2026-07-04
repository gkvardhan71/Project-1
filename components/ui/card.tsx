import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-3xl border border-border bg-card/75 p-6 shadow-premium backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-glow", className)}>
      {children}
    </div>
  );
}
