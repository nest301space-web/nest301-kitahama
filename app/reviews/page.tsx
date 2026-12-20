import type { Metadata } from "next";
import Link from "next/link";
import { BookingButton, Container, JsonLd } from "@/components/ui";
import { ReviewsBrowser } from "./ReviewsBrowser";
import { CATEGORIES, reviews } from "@/lib/reviews";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { RATING, SITE } from "@/lib/site";

const title = `お客様の声（レビュー${reviews.length}件）`;
const description = `${SITE.name}にいただいたレビュー${reviews.length}件を原文のまま掲載。会議・撮影・セミナー・ワークショップなど用途別、評価別に絞り込んで読めます。5点満点中で平均${RATING.value}点。`;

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
      <JsonLd data={graph(breadcrumbSchema([{ name: "お客様の声", path: "/reviews" }]))} />
      <Container className="py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>お客様の声</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">お客様の声</h1>
        <p className="mt-4 max-w-3xl font-medium">お客様の声は私たちの宝物。</p>
        <div className="mt-3 max-w-3xl space-y-3 text-[0.95rem] leading-relaxed text-ink-soft">
          <p>約400件の評価と、200件以上のレビューメッセージをいただいております（2026年12月時点）。</p>
          <p>
            2021年春のオープン以来、たくさんのお客様からレビューが寄せられ、本当にありがたいことに5点満点中で平均4.9点の高評価をいただいております。このページでは、NEST301のご利用を検討されている方に参考にしていただけるよう、頂戴したすべてのレビュー文を掲載しております（もちろん、せっかくお時間をかけていただいた文章ですので、編集はいっさい行っておりません）。うれしいお言葉もイマイチな点へのご指摘も、すべてありがたいご意見として受け止め運営改善に取り組んで参りました。今後も皆さまからのご意見を元に、より使いやすく居心地のいいスペースを目指してまいります。
          </p>
        </div>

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
            <BookingButton gaLabel="reviews" />
          </div>
        </div>
      </Container>
    </>
  );
}
