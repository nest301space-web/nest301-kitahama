"use client";

import { useMemo, useState } from "react";
import { ReviewCard } from "@/components/ReviewCard";
import { CATEGORIES, type CategoryKey, type Review } from "@/lib/reviews";

type RatingFilter = "all" | "5" | "4" | "3-";
type Sort = "new" | "old";

const RATING_FILTERS: { key: RatingFilter; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "5", label: "★5" },
  { key: "4", label: "★4" },
  { key: "3-", label: "★3以下" },
];

const chip = (active: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active ? "border-moss bg-moss text-white" : "border-line bg-white text-ink-soft hover:border-moss hover:text-moss"
  }`;

export function ReviewsBrowser({ reviews }: { reviews: Review[] }) {
  const [category, setCategory] = useState<CategoryKey | "all">("all");
  const [rating, setRating] = useState<RatingFilter>("all");
  const [sort, setSort] = useState<Sort>("new");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: reviews.length };
    for (const r of reviews) c[r.category] = (c[r.category] ?? 0) + 1;
    return c;
  }, [reviews]);

  const list = useMemo(() => {
    const filtered = reviews.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (rating === "5") return r.rating === 5;
      if (rating === "4") return r.rating === 4;
      if (rating === "3-") return r.rating <= 3;
      return true;
    });
    // 番号は投稿順のため、番号の大きい順＝新しい順
    return filtered.sort((a, b) => (sort === "new" ? b.id - a.id : a.id - b.id));
  }, [reviews, category, rating, sort]);

  return (
    <div>
      <div className="space-y-4 rounded-2xl border border-line bg-cream p-5">
        <fieldset>
          <legend className="text-xs font-bold tracking-wider text-wood">用途で絞り込む</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
              すべて（{counts.all}）
            </button>
            {CATEGORIES.filter((c) => counts[c.key]).map((c) => (
              <button key={c.key} type="button" aria-pressed={category === c.key} onClick={() => setCategory(c.key)} className={chip(category === c.key)}>
                {c.label}（{counts[c.key]}）
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <fieldset>
            <legend className="text-xs font-bold tracking-wider text-wood">評価で絞り込む</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {RATING_FILTERS.map((f) => (
                <button key={f.key} type="button" aria-pressed={rating === f.key} onClick={() => setRating(f.key)} className={chip(rating === f.key)}>
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="text-sm">
            <span className="mr-2 text-xs font-bold tracking-wider text-wood">並び順</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-lg border border-line bg-white px-3 py-1.5">
              <option value="new">新しい順</option>
              <option value="old">古い順</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        {list.length}件を表示中
      </p>

      {list.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-8 text-center text-ink-soft">条件に合うレビューはありません。</p>
      ) : (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {list.map((r) => (
            <li key={r.id}>
              <ReviewCard review={r} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
