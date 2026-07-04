"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { blogPosts } from "@/data/blog";

export function BlogSearch() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const value = query.toLowerCase();
    return blogPosts.filter((post) => [post.title, post.category, ...post.tags].join(" ").toLowerCase().includes(value));
  }, [query]);

  return (
    <div>
      <label className="mx-auto mb-8 flex max-w-2xl items-center gap-3 rounded-full border border-border bg-card px-5 py-3 shadow-premium">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles, categories, or tags" className="w-full bg-transparent text-sm outline-none" />
      </label>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Card key={post.title}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">{post.category}</p>
            <h3 className="mt-4 text-xl font-black">{post.title}</h3>
            <p className="mt-4 text-sm text-muted-foreground">{post.minutes} min read</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{tag}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
