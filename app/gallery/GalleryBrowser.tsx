"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PHOTO_CATEGORIES, type Photo, type PhotoCategory } from "@/lib/photos";

const chip = (active: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active ? "border-moss bg-moss text-white" : "border-line bg-white text-ink-soft hover:border-moss hover:text-moss"
  }`;

export function GalleryBrowser({ photos }: { photos: Photo[] }) {
  const [cat, setCat] = useState<PhotoCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const list = useMemo(() => (cat === "all" ? photos : photos.filter((p) => p.category === cat)), [photos, cat]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    photos.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [photos]);

  const show = useCallback(
    (i: number) => {
      setOpen((i + list.length) % list.length);
      if (!dialog.current?.open) dialog.current?.showModal();
    },
    [list.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "ArrowRight") show(open + 1);
      if (e.key === "ArrowLeft") show(open - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, show]);

  const current = open !== null ? list[open] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="写真のカテゴリ">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>
          すべて（{photos.length}）
        </button>
        {PHOTO_CATEGORIES.filter((c) => counts[c.key]).map((c) => (
          <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => setCat(c.key)} className={chip(cat === c.key)}>
            {c.label}（{counts[c.key]}）
          </button>
        ))}
      </div>

      <ul className="mt-6 columns-2 gap-3 sm:columns-3 lg:columns-4">
        {list.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid">
            <button type="button" onClick={() => show(i)} className="group block w-full overflow-hidden rounded-xl bg-white text-left">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <p className="mt-1.5 px-0.5 text-xs leading-snug text-ink-soft">{p.alt}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92dvh] w-[min(96vw,1200px)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
        aria-label="写真の拡大表示"
      >
        {current && (
          <figure className="relative">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="96vw"
              className="mx-auto max-h-[80dvh] w-auto rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/90">
              {current.alt}（{open! + 1} / {list.length}）
            </figcaption>
            <button type="button" onClick={() => show(open! - 1)} aria-label="前の写真" className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl">
              ‹
            </button>
            <button type="button" onClick={() => show(open! + 1)} aria-label="次の写真" className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl">
              ›
            </button>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="閉じる" className="absolute -top-2 right-0 flex size-10 -translate-y-full items-center justify-center rounded-full bg-white/85 text-lg">
              ×
            </button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
