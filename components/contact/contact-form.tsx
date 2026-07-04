"use client";

import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ContactFields = {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
};

export function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFields>();

  function onSubmit() {
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 rounded-3xl border border-border bg-card/75 p-6 shadow-premium backdrop-blur-xl">
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Name" placeholder="Your name" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email", { required: "Email is required" })} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Phone" placeholder="+91 ..." {...register("phone")} />
        <label className="grid gap-2 text-sm font-bold">
          Inquiry Type
          <select className="min-h-12 rounded-2xl border border-border bg-background/70 px-4 outline-none" {...register("inquiryType", { required: true })}>
            <option>Training</option>
            <option>Consulting</option>
            <option>Corporate</option>
            <option>Freelancing</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold">
        Message
        <textarea className="min-h-36 rounded-2xl border border-border bg-background/70 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/15" placeholder="Tell me about your training or consulting need" {...register("message", { required: true })} />
      </label>
      <div className="flex flex-wrap gap-3">
        <Button type="submit"><Send className="mr-2 h-4 w-4" /> Send Message</Button>
        <Button href="https://calendly.com/" variant="secondary">Schedule Meeting</Button>
      </div>
    </form>
  );
}
