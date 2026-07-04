import type { Metadata } from "next";
import { BadgeCheck, Clock, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Courses",
  description: "Premium Looker, BigQuery, Power BI, SQL, and Generative AI courses for BI professionals."
};

export default function CoursesPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Courses" title="Real-world training programs with projects and certificates">
        <div className="grid gap-6 lg:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.title}>
              <div className="mb-6 grid aspect-video place-items-center rounded-3xl bg-gradient-to-br from-blue-500/20 via-muted to-violet-500/20">
                <GraduationCap className="h-12 w-12 text-primary" />
              </div>
              <h2 className="text-2xl font-black">{course.title}</h2>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" /> {course.duration}</span>
                <span>{course.level}</span>
                <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4" /> Certificate</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {course.topics.map((topic) => (
                  <span key={topic} className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{topic}</span>
                ))}
              </div>
              <p className="mt-5 text-sm font-bold">{course.projects}</p>
              <Button href="/contact" className="mt-6">Enroll Now</Button>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
