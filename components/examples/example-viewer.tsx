"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Code2,
  Copy,
  Maximize2,
  MessageSquareText,
  X,
} from "lucide-react";

type PanelMode = "code" | "prompt";

/** 논리 뷰포트 — iframe은 이 크기로 렌더링한 뒤 scale로 패널에 맞춤 */
const PREVIEW_BASE_W = 1280;
const PREVIEW_BASE_H = 800;

function useToastTimer(durationMs: number) {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState<string>("");

  React.useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => setOpen(false), durationMs);
    return () => window.clearTimeout(t);
  }, [open, durationMs]);

  return {
    open,
    message,
    show(msg: string) {
      setMessage(msg);
      setOpen(true);
    },
    close() {
      setOpen(false);
    },
  };
}

async function copyToClipboard(text: string) {
  await navigator.clipboard.writeText(text);
}

function usePreviewScale(shellRef: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = React.useState(1);

  React.useLayoutEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    function measure() {
      const node = shellRef.current;
      if (!node) return;
      const w = node.clientWidth;
      const h = node.clientHeight;
      if (w <= 0 || h <= 0) return;
      const s = Math.min(w / PREVIEW_BASE_W, h / PREVIEW_BASE_H, 1);
      setScale(s > 0 ? s : 1);
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shellRef]);

  return scale;
}

export function ExampleViewer({
  title,
  description,
  html,
  prompt,
}: {
  title: string;
  description: string;
  html: string;
  prompt: string;
}) {
  const [mode, setMode] = React.useState<PanelMode>("code");
  const [copied, setCopied] = React.useState<PanelMode | null>(null);
  const [fullOpen, setFullOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const shellRef = React.useRef<HTMLDivElement>(null);
  const scale = usePreviewScale(shellRef);
  const toast = useToastTimer(1600);

  const rightText = mode === "code" ? html : prompt;
  const rightLabel = mode === "code" ? "HTML 코드" : "프롬프트";

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!fullOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setFullOpen(false);
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [fullOpen]);

  async function onCopy(kind: PanelMode) {
    try {
      await copyToClipboard(kind === "code" ? html : prompt);
      setCopied(kind);
      toast.show("복사 완료");
      window.setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 900);
    } catch {
      toast.show("복사 실패 (권한을 확인해주세요)");
    }
  }

  const previewHeightClass =
    "h-[min(72vh,860px)] min-h-[min(40vh,420px)] max-h-[860px]";

  const overlay =
    fullOpen && mounted ? (
      <div
        className="fixed inset-0 z-300 flex flex-col bg-zinc-50 text-foreground dark:bg-zinc-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-full-title"
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-black/10 bg-white/90 px-4 py-3 backdrop-blur-sm dark:border-black/10 dark:bg-white/80">
          <h2
            id="preview-full-title"
            className="min-w-0 truncate text-sm font-semibold sm:text-base"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={() => setFullOpen(false)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-zinc-50 dark:border-black/15 dark:hover:bg-zinc-50"
          >
            <X className="h-4 w-4" aria-hidden />
            닫기
          </button>
        </header>
        <div className="min-h-0 flex-1 bg-zinc-50 p-2 sm:p-4 dark:bg-zinc-100">
          <iframe
            title={`${title} 전체 미리보기`}
            srcDoc={html}
            className="h-full w-full rounded-lg border border-black/10 bg-white shadow-sm dark:border-black/10"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    ) : null;

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 px-4 py-3 dark:border-white/10">
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-semibold text-foreground">
                {title}
              </h2>
              <p className="mt-0.5 truncate text-xs text-foreground/70">
                {description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setFullOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-2.5 py-1.5 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-zinc-50 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                전체로 보기
              </button>
              <span className="rounded-full border border-black/5 bg-black/3 px-2.5 py-1 text-xs font-medium text-foreground/70 dark:border-white/10 dark:bg-white/10">
                Preview
              </span>
            </div>
          </div>
          <div className="border-t border-black/5 bg-zinc-100/90 dark:border-white/10 dark:bg-zinc-950/80">
            <div
              ref={shellRef}
              className={`flex w-full items-center justify-center overflow-hidden px-2 py-3 sm:px-3 ${previewHeightClass}`}
              aria-label="미리보기: 비율을 유지해 패널에 맞게 축소합니다."
            >
              <div
                className="relative overflow-hidden rounded-lg shadow-sm"
                style={{
                  width: PREVIEW_BASE_W * scale,
                  height: PREVIEW_BASE_H * scale,
                }}
              >
                <iframe
                  title={`${title} preview`}
                  srcDoc={html}
                  className="absolute left-0 top-0 rounded-lg border border-black/10 bg-white dark:border-white/10"
                  style={{
                    width: PREVIEW_BASE_W,
                    height: PREVIEW_BASE_H,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                  }}
                  sandbox="allow-scripts"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 px-4 py-3 dark:border-white/10">
            <div className="inline-flex rounded-xl border border-black/5 bg-black/3 p-1 dark:border-white/10 dark:bg-white/10">
              <button
                type="button"
                onClick={() => setMode("code")}
                className={[
                  "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                  mode === "code"
                    ? "bg-white text-foreground shadow-sm dark:bg-black"
                    : "text-foreground/70 hover:text-foreground",
                ].join(" ")}
              >
                <Code2 className="h-4 w-4" />
                코드 보기
              </button>
              <button
                type="button"
                onClick={() => setMode("prompt")}
                className={[
                  "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                  mode === "prompt"
                    ? "bg-white text-foreground shadow-sm dark:bg-black"
                    : "text-foreground/70 hover:text-foreground",
                ].join(" ")}
              >
                <MessageSquareText className="h-4 w-4" />
                프롬프트 보기
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onCopy(mode)}
                className="inline-flex items-center gap-2 rounded-xl border border-black/5 bg-black/3 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-black/6 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15"
              >
                {copied === mode ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {rightLabel} 복사
              </button>
            </div>
          </div>

          <div className="relative">
            <pre
              className={`${previewHeightClass} overflow-auto p-4 text-xs leading-5 text-foreground/90`}
            >
              <code>{rightText}</code>
            </pre>
          </div>

          {toast.open ? (
            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-black/5 bg-white/90 px-4 py-2 text-xs font-semibold text-foreground shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/70">
              {toast.message}
            </div>
          ) : null}
        </section>
      </div>

      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </>
  );
}
