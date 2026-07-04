import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-bold">
      {label}
      <input
        className={cn("min-h-12 rounded-2xl border border-border bg-background/70 px-4 text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15", className)}
        {...props}
      />
      {error ? <span className="text-xs text-red-500">{error}</span> : null}
    </label>
  );
}
