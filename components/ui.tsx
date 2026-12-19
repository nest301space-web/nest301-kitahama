import type { ReactNode } from "react";
import { BOOKING_URL } from "@/lib/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-5xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  tone = "paper",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  /** 簡潔な結論（AIO用：見出し直下に1〜2文で置く） */
  lead?: ReactNode;
  children: ReactNode;
  tone?: "paper" | "cream";
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={tone === "cream" ? "bg-cream" : ""}>
      <Container className="py-16 sm:py-20">
        {eyebrow && <p className="text-xs font-bold tracking-[0.2em] text-wood uppercase">{eyebrow}</p>}
        <h2 id={id ? `${id}-title` : undefined} className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          {title}
        </h2>
        {lead && <p className="mt-4 max-w-3xl text-[0.98rem] font-medium text-ink">{lead}</p>}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

export function BookingButton({ label = "空き状況を確認して予約する", className = "", gaLabel = "button" }: { label?: string; className?: string; gaLabel?: string }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener"
      data-ga="booking_click"
      data-ga-label={gaLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-moss px-7 py-3.5 text-[0.95rem] font-bold text-white shadow-sm transition hover:bg-moss-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss ${className}`}
    >
      {label}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current">
        <path d="M11 3h6v6h-2V6.41l-6.29 6.3-1.42-1.42L13.59 5H11V3ZM4 5h5v2H5v8h8v-4h2v6H3V5h1Z" />
      </svg>
    </a>
  );
}

export function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "size-5" : "size-4";
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`5点中${value}点`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={`${cls} ${i <= Math.round(value) ? "fill-star" : "fill-line"}`}>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function TableWrap({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="data-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
