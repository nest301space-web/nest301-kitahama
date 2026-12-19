import type { Metadata } from "next";
import Link from "next/link";
import { Container, JsonLd } from "@/components/ui";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { COUPON, SITE, UPNOW_URL } from "@/lib/site";

const title = `${COUPON.rate}%オフクーポン（${COUPON.validUntilLabel}まで）`;
const description = `${SITE.name}で使える${COUPON.rate}%オフのクーポンコード。直前割・早割と併用でき、予約サイト【upnow】でのご予約に使えます。有効期限は${COUPON.validUntilLabel}です。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/coupon" },
  openGraph: { url: "/coupon", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

export default function CouponPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "クーポン", path: "/coupon" }]))} />
      <Container className="max-w-3xl py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>クーポン</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">クーポン</h1>
        <p className="mt-4 font-medium">お得なクーポンを配布中です。予約サイト【upnow】でのご予約に使えます。</p>

        <div className="mt-8 overflow-hidden rounded-3xl border-2 border-dashed border-moss bg-white text-center">
          <div className="bg-moss px-6 py-4 text-white">
            <p className="text-sm font-bold tracking-wider">{COUPON.rate}%OFF COUPON</p>
          </div>
          <div className="px-6 py-8">
            <p className="text-sm text-ink-soft">クーポンコード</p>
            <p className="mt-2 font-mono text-4xl font-bold tracking-[0.15em] text-moss-dark select-all sm:text-5xl">{COUPON.code}</p>
            <p className="mt-4 font-bold">{COUPON.rate}%オフクーポンです！直前割・早割との併用可！</p>
            <p className="mt-2 text-sm">
              有効期限：<span className="font-bold text-wood">{COUPON.validUntilLabel}</span>
            </p>
            <ul className="mx-auto mt-4 inline-block text-left text-sm text-ink-soft">
              {COUPON.conditions.slice(1).map((c) => (
                <li key={c}>※{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-12 font-display text-2xl font-semibold">クーポンの使い方</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          <li>
            下のボタンから予約サイト【upnow】を開き、日時と予約内容を選びます。
          </li>
          <li>「お客様情報入力」画面で、クーポンコード「{COUPON.code}」を入力します。</li>
        </ol>
        <p className="mt-4 text-sm text-ink-soft">{COUPON.notes.map((n) => `※${n}`).join(" ")}</p>

        <div className="mt-8 text-center">
          <a
            href={UPNOW_URL}
            target="_blank"
            rel="noopener"
            data-ga="booking_click"
            data-ga-label="coupon_page"
            className="inline-flex items-center justify-center rounded-full bg-moss px-8 py-4 font-bold text-white shadow-sm transition hover:bg-moss-dark"
          >
            upnowで予約してクーポンを使う
          </a>
        </div>
      </Container>
    </>
  );
}
