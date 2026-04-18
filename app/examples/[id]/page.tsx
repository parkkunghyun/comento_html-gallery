import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ExampleViewer } from "@/components/examples/example-viewer";
import { getExampleById } from "@/data/examples";

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const example = await getExampleById(id);

  if (!example) notFound();

  return (
    <div className="min-h-full bg-zinc-50 font-sans text-foreground dark:bg-black">
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-black/5 bg-white px-3 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            갤러리로
          </Link>
        </div>

        <ExampleViewer
          title={example.title}
          description={example.description}
          html={example.html}
          prompt={example.prompt}
        />
      </main>
    </div>
  );
}

