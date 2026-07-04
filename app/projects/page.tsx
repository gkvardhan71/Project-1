import type { Metadata } from "next";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Professional analytics project case studies across Looker, BigQuery, Power BI, retail, finance, healthcare, and customer insights."
};

export default function ProjectsPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Projects" title="BI case studies designed for business impact">
        <div className="grid gap-6">
          {projects.map((project) => (
            <Card key={project.title}>
              <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
                <div>
                  <h2 className="text-3xl font-black">{project.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.overview}</p>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div><h3 className="font-black">Problem</h3><p className="mt-2 text-sm text-muted-foreground">{project.problem}</p></div>
                    <div><h3 className="font-black">Solution</h3><p className="mt-2 text-sm text-muted-foreground">{project.solution}</p></div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => <span key={tech} className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{tech}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="secondary"><Github className="mr-2 h-4 w-4" /> GitHub</Button>
                    <Button><ExternalLink className="mr-2 h-4 w-4" /> Live Demo</Button>
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="grid min-h-40 place-items-center rounded-3xl border border-dashed border-border bg-muted/50 text-sm font-bold text-muted-foreground">Screenshot Placeholder</div>
                  <div className="grid min-h-40 place-items-center rounded-3xl border border-dashed border-border bg-muted/50 text-sm font-bold text-muted-foreground">Architecture Diagram Placeholder</div>
                  <div className="rounded-3xl bg-primary/10 p-5 text-sm font-bold text-primary">{project.impact.join(" • ")}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
