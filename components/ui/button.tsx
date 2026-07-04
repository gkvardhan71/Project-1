import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
};

export function Button({ href, children, className, variant = "primary", type = "button" }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-extrabold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    variant === "primary" && "bg-foreground text-background shadow-premium hover:-translate-y-0.5",
    variant === "secondary" && "border border-border bg-card/80 text-foreground hover:-translate-y-0.5 hover:bg-muted",
    variant === "ghost" && "text-muted-foreground hover:text-foreground",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
