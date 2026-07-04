import Link from "next/link";
import { Github, Gitlab, Linkedin, Mail } from "lucide-react";
import { navItems, owner } from "@/data/site";

const icons = [Linkedin, Gitlab, Github, Mail];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/35">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-black">{owner.name}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{owner.mission}</p>
          <p className="mt-5 text-xs font-bold text-muted-foreground">Built with Next.js + Tailwind CSS</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-black">Quick Links</h3>
            <div className="mt-4 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-muted-foreground transition hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-black">Social</h3>
            <div className="mt-4 flex gap-2">
              {owner.social.slice(0, 4).map((item, index) => {
                const Icon = icons[index];
                return (
                  <Link key={item.label} href={item.href} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
