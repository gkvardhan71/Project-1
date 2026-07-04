"use client";

import { motion } from "framer-motion";
import { ArrowDown, ChevronRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { owner } from "@/data/site";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pt-36 sm:px-6 lg:px-8 lg:pt-28">
      <div className="absolute inset-0 bg-grid-light bg-[length:48px_48px] opacity-50 dark:bg-grid-dark" />
      <motion.div
        className="absolute left-1/2 top-32 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl"
        animate={{ x: [-120, 120, -120], y: [0, 80, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.26em] text-primary">{owner.title}</p>
          <h1 className="mt-5 max-w-4xl font-display text-6xl font-black leading-[0.9] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            {owner.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">{owner.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/courses">Explore Courses</Button>
            <Button href="/projects" variant="secondary">View Projects</Button>
            <Button href="/contact" variant="ghost">Contact Me <ChevronRight className="ml-1 h-4 w-4" /></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="rounded-[2rem] border border-border bg-card/70 p-4 shadow-premium backdrop-blur-2xl">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-slate-100">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <pre className="overflow-hidden font-mono text-sm leading-7 text-blue-100">
                {`explore: revenue_insights
join: customer_segments
measure: conversion_rate
dimension: business_impact

result: industry_ready`}
              </pre>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-3xl border border-border bg-card/80 p-5 shadow-premium backdrop-blur-xl">
            <Code2 className="mb-3 h-5 w-5 text-primary" />
            <p className="text-sm font-black">Real-time BI Projects</p>
            <p className="mt-1 text-xs text-muted-foreground">Looker, BigQuery, Power BI</p>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-bold text-muted-foreground sm:flex">
        Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
