import type { Metadata } from "next";
import Link from "next/link";
import { BookingButton, Container, JsonLd } from "@/components/ui";
import { ReviewsBrowser } from "./ReviewsBrowser";
import { CATEGORIES, reviews } from "@/lib/reviews";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { RATING, SITE } from "@/lib/site";

const title = `利用者レビュー${reviews.length}件（会議・撮影・セミナー・ワークショップ）`;
const description = `${SITE.name}の利用者レビュー${reviews.length}件を、会議・撮影・セミナー・ワークショップなど用途別、評価別に絞り込んで読めます。平均総合評価${RATING.value}（${RATING.count}件・${RATING.source}実績）。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

export default function ReviewsPage() {
  const counts = CATEGORIES.map((c) => ({ ...c, n: reviews.filter((r) => r.category === c.key).length })).filter((c) => c.n > 0);

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "利用者レビュー", path: "/reviews" }]))} />
      <Container className="py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>利用者レビュー</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">利用者レビュー</h1>
        <p className="mt-4 max-w-3xl font-medium">
          {SITE.name}をご利用いただいた方のレビュー{reviews.length}件を掲載しています。用途と評価で絞り込めます。
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          平均総合評価 {RATING.value} / {RATING.best}（{RATING.count}件）は{RATING.source}上の実績です。このページには、そのうち独自に整理した{reviews.length}件を、評価の高低にかかわらずすべて掲載しています。
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="data-table">
            <caption className="sr-only">用途別のレビュー件数</caption>
            <thead>
              <tr>
                <th scope="col">用途</th>
                <th scope="col">件数</th>
              </tr>
            </thead>
            <tbody>
              {counts.map((c) => (
                <tr key={c.key}>
                  <th scope="row" className="!w-auto">{c.label}</th>
                  <td>{c.n}件</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10">
          <ReviewsBrowser reviews={reviews} />
        </div>

        <div className="mt-12 rounded-2xl bg-moss-light p-8 text-center">
          <p className="font-bold">空き状況の確認・ご予約はこちら（最安価格）</p>
          <div className="mt-4">
            <BookingButton />
          </div>
        </div>
      </Container>
    </>
  );
}
