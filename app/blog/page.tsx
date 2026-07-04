import type { Metadata } from "next";
import { BlogSearch } from "@/components/blog/blog-search";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Blog",
  description: "BI articles covering LookML interviews, BigQuery optimization, Power BI DAX, SQL, analytics careers, and Generative AI."
};

export default function BlogPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Blog" title="Practical writing for BI developers and analytics engineers">
        <BlogSearch />
      </Section>
    </main>
  );
}
