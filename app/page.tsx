import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { getExamples } from "@/data/examples";

export default async function Home() {
  const examples = await getExamples();

  return (
    <div className="min-h-full bg-zinc-50 font-sans text-foreground dark:bg-black">
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="mb-8 flex flex-col gap-3">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            HTML 제작 도우미 갤러리
          </h1>
          <p className="max-w-2xl text-pretty text-sm leading-6 text-foreground/70 sm:text-base">
            카드 클릭을 통해 결과 화면을 확인하고, 코드와 프롬프트를 함께 복사하여
            HTML 제작에 활용하실 수 있습니다.
          </p>
        </header>

        <GalleryGrid examples={examples} />
      </main>
    </div>
  );
}
