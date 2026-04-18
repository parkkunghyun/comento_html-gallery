"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { HtmlExample } from "@/types/html-example";

export function GalleryCard({ example }: { example: HtmlExample }) {
  return (
    <Link
      href={`/examples/${example.id}`}
      className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5"
    >
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/0 via-purple-500/0 to-emerald-500/0 transition-opacity group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-emerald-500/10" />

      <div className="relative flex h-full flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-foreground">
              {example.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-foreground/70">
              {example.description}
            </p>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground/70" />
        </div>

        {example.tags?.length ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {example.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/5 bg-black/3 px-2.5 py-1 text-xs font-medium text-foreground/70 dark:border-white/10 dark:bg-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}

