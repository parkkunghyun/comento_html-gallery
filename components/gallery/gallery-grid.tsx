"use client";

import { GalleryCard } from "@/components/gallery/gallery-card";
import type { HtmlExample } from "@/types/html-example";

export function GalleryGrid({ examples }: { examples: HtmlExample[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {examples.map((ex) => (
        <GalleryCard key={ex.id} example={ex} />
      ))}
    </div>
  );
}

