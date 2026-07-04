import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { courses } from "@/data/courses";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/resources";
import { owner, skills } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Section eyebrow="Trusted expertise" title="Enterprise BI training with product-grade clarity">
        <div className="grid gap-5 md:grid-cols-4">
          {owner.stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <p className="font-display text-4xl font-black">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section eyebrow="Capabilities" title="Built around the modern analytics stack" className="pt-0">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.slice(0, 8).map((skill) => {
            const Icon = skill.icon;
            return (
              <Card key={skill.name}>
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-5 text-xl font-black">{skill.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{skill.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>
      <Section eyebrow="Featured courses" title="Practical programs for serious professionals" className="pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <Card key={course.title}>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">{course.level}</p>
              <h3 className="mt-4 text-2xl font-black">{course.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground">{course.duration} • {course.projects}</p>
              <div className="mt-6 grid gap-2">
                {course.topics.slice(0, 4).map((topic) => (
                  <p key={topic} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> {topic}</p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section eyebrow="Proof of work" title="Analytics systems, not decorative dashboards" className="pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <Card key={project.title}>
              <h3 className="text-2xl font-black">{project.title}</h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.overview}</p>
              <p className="mt-5 inline-flex items-center text-sm font-black text-primary">View case study <ArrowRight className="ml-2 h-4 w-4" /></p>
            </Card>
          ))}
        </div>
      </Section>
      <Section eyebrow="Testimonials" title="What learners and teams say" className="pt-0">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name}>
              <div className="mb-5 h-14 w-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-500" />
              <p className="text-sm leading-7 text-muted-foreground">"{item.review}"</p>
              <p className="mt-5 font-black">{item.name}</p>
              <p className="text-sm text-muted-foreground">{item.designation}, {item.company}</p>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
