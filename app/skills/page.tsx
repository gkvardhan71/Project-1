import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { skills } from "@/data/site";

export const metadata: Metadata = {
  title: "Skills",
  description: "LookML, BigQuery, Power BI, SQL, Python, Generative AI, BI design, and optimization expertise."
};

export default function SkillsPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Skills" title="Deep BI capabilities with practical delivery context">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <Card key={skill.name}>
                <div className="flex items-start justify-between gap-4">
                  <Icon className="h-7 w-7 text-primary" />
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-black text-primary">{skill.level}</span>
                </div>
                <h2 className="mt-6 text-2xl font-black">{skill.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{skill.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>
    </main>
  );
}
