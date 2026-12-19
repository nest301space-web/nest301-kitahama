import Image from "next/image";
import { Stars } from "@/components/ui";
import { avatarOf, categoryLabel, formatDate, type Review } from "@/lib/reviews";

export function ReviewCard({ review, clamp = false }: { review: Review; clamp?: boolean }) {
  const avatar = avatarOf(review);
  const meta = [review.purpose, review.people ? `${review.people}名` : null, review.guest, formatDate(review.date)].filter(Boolean);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-paper ring-1 ring-line">
            <Image src={avatar.src} alt={avatar.label} width={96} height={96} className="size-8" />
          </span>
          <Stars value={review.rating} />
        </div>
        <span className="rounded-full bg-moss-light px-2.5 py-0.5 text-[0.7rem] font-bold text-moss-dark">{categoryLabel(review.category)}</span>
      </div>
      {review.title && <h3 className="mt-3 font-bold leading-snug">{review.title}</h3>}
      <p className={`mt-2 text-[0.92rem] leading-relaxed whitespace-pre-line text-ink-soft ${clamp ? "line-clamp-6" : ""}`}>{review.body}</p>
      <p className="mt-auto pt-4 text-xs text-ink-soft/80">
        {meta.join("・")}
        {review.edited && <span className="ml-1">※一部表現を編集</span>}
      </p>
    </article>
  );
}
