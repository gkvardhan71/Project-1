import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { owner } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Keshavardhan for training, consulting, corporate programs, and freelance BI work."
};

export default function ContactPage() {
  return (
    <main className="pt-32 lg:pt-20">
      <Section eyebrow="Contact" title="Start a training, consulting, or BI delivery conversation">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm />
          <div className="grid gap-5">
            <Card>
              <h2 className="text-xl font-black">Direct channels</h2>
              <div className="mt-5 grid gap-3">
                {owner.social.map((item) => (
                  <a key={item.label} href={item.href} className="rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm font-bold transition hover:bg-muted">
                    {item.label}
                  </a>
                ))}
              </div>
            </Card>
            <Card className="grid min-h-64 place-items-center text-center">
              <div>
                <p className="font-black">Google Maps Placeholder</p>
                <p className="mt-2 text-sm text-muted-foreground">Available for remote training, corporate sessions, and consulting calls.</p>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </main>
  );
}
