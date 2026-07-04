import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { owner, timeline } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Professional background, mission, career timeline, and analytics training expertise."
};

export default function AboutPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="About" title="A trainer and consultant for the analytics engineering era">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="min-h-[420px] bg-gradient-to-br from-blue-500/20 via-card to-violet-500/20">
            <div className="grid h-full place-items-center rounded-3xl border border-dashed border-border">
              <div className="text-center">
                <div className="mx-auto h-32 w-32 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 shadow-glow" />
                <p className="mt-5 text-sm font-bold text-muted-foreground">Professional Photo</p>
              </div>
            </div>
          </Card>
          <div>
            <p className="text-lg leading-8 text-muted-foreground">{owner.mission}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {owner.stats.map((stat) => (
                <Card key={stat.label}>
                  <p className="font-display text-4xl font-black">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section eyebrow="Career Timeline" title="From dashboards to enterprise-ready training" className="pt-0">
        <div className="mx-auto max-w-3xl">
          {timeline.map((item, index) => (
            <div key={item} className="relative border-l border-border pb-8 pl-8 last:pb-0">
              <span className="absolute -left-3 top-0 grid h-6 w-6 place-items-center rounded-full bg-primary text-xs font-black text-primary-foreground">{index + 1}</span>
              <h3 className="text-xl font-black">{item}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Built practical expertise through hands-on delivery, stakeholder communication, and measurable analytics outcomes.</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
