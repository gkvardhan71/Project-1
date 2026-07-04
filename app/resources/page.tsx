import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { resources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Free Resources",
  description: "Download BI cheat sheets, resume templates, interview questions, and dashboard design checklists."
};

export default function ResourcesPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Free Resources" title="Cheat sheets and templates for faster career progress">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <Card key={resource}>
              <Download className="h-6 w-6 text-primary" />
              <h2 className="mt-5 text-xl font-black">{resource}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">A polished, practical download designed for interviews, projects, and day-to-day BI work.</p>
              <Button variant="secondary" className="mt-6">Download</Button>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
