import Image from "next/image";
import Link from "next/link";
import { BookingButton, Container, JsonLd, Section, Stars, TableWrap } from "@/components/ui";
import { ReviewCard } from "@/components/ReviewCard";
import { featuredReviews } from "@/lib/reviews";
import { GALLERY_PHOTOS, GALLERY_PREVIEW, HERO_SLIDES } from "@/lib/photos";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CancelPolicyChart } from "@/components/CancelPolicyChart";
import { faqSchema, graph, venueSchema, websiteSchema } from "@/lib/schema";
import {
  ACCESS,
  ACCESS_IMAGES,
  NEARBY_FOOD,
  ADDRESS,
  BOOKING_URL,
  EQUIPMENT_FREE,
  FAQS,
  NETWORK,
  OPTIONS_PAID,
  PRICING,
  RATING,
  SITE,
  SPEC,
  USES,
  COPY,
  COUPON,
  PRICING_SOURCE_NOTE,
  yen,
} from "@/lib/site";

const FACT_ICONS: Record<string, string> = {
  // 電車
  train: "M12 2c-4 0-8 .5-8 4v9.5A3.5 3.5 0 0 0 7.5 19L6 20.5v.5h2.2l2-2h3.6l2 2H18v-.5L16.5 19a3.5 3.5 0 0 0 3.5-3.5V6c0-3.5-4-4-8-4Zm-6 4h12v5H6V6Zm1.5 8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm9 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  // 人
  people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7.5 0a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM9 13c-3.3 0-7 1.7-7 4.5V20h14v-2.5C16 14.7 12.3 13 9 13Zm7.5 0c-.6 0-1.2.1-1.8.2 1.4 1 2.3 2.4 2.3 4.3V20h5v-2.5c0-2.8-3.1-4.5-5.5-4.5Z",
  // 円
  yen: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.6 5-2.7 4.5H15v1.5h-2.2v1.2H15v1.5h-2.2V18h-1.6v-2.3H9v-1.5h2.2V13H9v-1.5h2.1L8.4 7h1.8L12 10.2 13.8 7h1.8Z",
  // きらめき（特徴）
  spark: "M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Zm6.5 11 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z",
};

const ICONS: Record<string, string> = {
  meeting: "M4 6h16v9H4V6Zm2 2v5h12V8H6Zm-1 9h14v2H5v-2Z",
  laptop: "M5 5h14v10H5V5Zm2 2v6h10V7H7ZM2 17h20v2H2v-2Z",
  board: "M3 4h18v12H13v2.5l3 2.5h-2.6L12 19.8 10.6 21H8l3-2.5V16H3V4Zm2 2v8h14V6H5Z",
  craft: "M14.7 3.3l6 6-2.1 2.1-1.4-1.4-6.4 6.4.7.7-2.1 2.1-.7-.7L5 22l-3-3 3.5-3.7-.7-.7 2.1-2.1.7.7 6.4-6.4-1.4-1.4 2.1-2.1Z",
  camera: "M8 5l1.5-2h5L16 5h4v14H4V5h4Zm4 3.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9Zm0 2a2.5 2.5 0 110 5 2.5 2.5 0 010-5Z",
  film: "M4 4h16v16H4V4Zm2 2v2h2V6H6Zm10 0v2h2V6h-2ZM6 10v4h2v-4H6Zm10 0v4h2v-4h-2ZM6 16v2h2v-2H6Zm10 0v2h2v-2h-2ZM10 6v12h4V6h-4Z",
};

export default function HomePage() {
  const keyFacts = [
    { k: "アクセス", v: "北浜駅 徒歩5分", icon: "train" },
    { k: "定員・広さ", v: `${SPEC.capacityMin}〜${SPEC.capacityMax}名・${SPEC.areaLabel}`, icon: "people" },
    { k: "料金", v: `1時間 ${yen(PRICING.hourly)}〜`, icon: "yen" },
    { k: "特徴", v: "土足OK、高速光回線", icon: "spark" },
  ];

  return (
    <>
      <JsonLd data={graph(websiteSchema(), venueSchema(), faqSchema())} />

      {/* ヒーロー */}
      <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_top_right,var(--color-moss-light),transparent_55%),radial-gradient(ellipse_at_bottom_left,var(--color-wood-light),transparent_50%)]">
        <Container className="pt-6 pb-14 sm:pt-10 sm:pb-20">
          <HeroCarousel slides={HERO_SLIDES} />
          <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-bold text-moss-dark">
                <Stars value={RATING.value} />
                平均 {RATING.value}・{RATING.badges[0]}
              </p>
              <h1 className="mt-5 font-display text-4xl leading-tight font-semibold tracking-wide sm:text-5xl">{SITE.name}</h1>
              <p className="mt-4 font-display text-2xl leading-snug font-semibold text-moss-dark sm:text-3xl">
                {COPY.catch[0]}
                <br />
                {COPY.catch[1]}
              </p>
              <p className="mt-3 text-ink-soft">
                北浜駅徒歩5分、1〜9名で貸切できるレンタルスペース。モニター4台・高速光回線・電動昇降デスクを無料でお使いいただけます。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookingButton gaLabel="hero" />
                <Link
                  href="/gallery"
                  className="inline-flex items-center justify-center rounded-full border border-ink/20 bg-white/60 px-7 py-3.5 text-[0.95rem] font-bold transition hover:border-moss hover:text-moss"
                >
                  写真をもっと見る
                </Link>
              </div>
              <Link
                href="/coupon"
                data-ga="coupon_click"
                data-ga-label="hero"
                className="group mt-5 flex items-center gap-4 rounded-2xl border-2 border-dashed border-wood bg-wood-light/70 px-5 py-3.5 transition hover:bg-wood-light"
              >
                <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-full bg-wood text-white">
                  <span className="text-lg leading-none font-bold">{COUPON.rate}%</span>
                  <span className="text-[0.6rem] leading-none font-bold">OFF</span>
                </span>
                <span className="flex-1">
                  <span className="block font-bold text-ink">{COUPON.rate}%オフクーポン配布中！</span>
                  <span className="block text-xs text-ink-soft">直前割・早割と併用OK ／ {COUPON.validUntilLabel}まで</span>
                </span>
                <span className="shrink-0 text-sm font-bold text-wood group-hover:underline">コードを見る →</span>
              </Link>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {keyFacts.map((f) => (
                <div key={f.k} className="rounded-2xl border border-line bg-white/80 p-5 shadow-sm">
                  <dt className="flex items-center gap-2 text-xs font-bold tracking-wider text-wood">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-moss">
                      <path d={FACT_ICONS[f.icon]} />
                    </svg>
                    {f.k}
                  </dt>
                  <dd className="mt-2 font-display text-base leading-snug font-semibold break-keep sm:text-xl">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 紹介文 */}
      <Section id="about" eyebrow="About" title="「巣」のようなレンタルスペース">
        <div className="max-w-3xl space-y-4 text-[1.02rem] leading-loose">
          <p>{COPY.intro[0]}</p>
          <p>
            2021年の春オープン以来、会議や商談、サテライトオフィス、各種ワークショップ、写真や動画撮影など、さまざまなシーンで
            <Link href="/reviews" className="font-bold text-moss underline underline-offset-4">
              たくさんの方々
            </Link>
            にご利用いただいております。
          </p>
          <p>
            パーティースペースだとカジュアルすぎる・靴を脱がないといけない、でも会議室だと事務的すぎる、などでお悩みの方にぴったりの
            <Link href="/gallery" className="font-bold text-moss underline underline-offset-4">
              落ち着いたおしゃれな空間
            </Link>
            です。
          </p>
        </div>
      </Section>

      {/* 利用用途 */}
      <Section id="uses" eyebrow="Use cases" title="ご利用用途（例）" tone="cream" lead="少人数の会議・テレワークから、教室・撮影まで1室でまかなえます。">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map((u) => (
            <li key={u.title} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Image src={u.image} alt={u.alt} width={600} height={400} sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" className="aspect-[3/2] w-full object-cover" />
              <div className="p-5">
                <h3 className="flex items-center gap-2 font-bold">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-moss">
                    <path d={ICONS[u.icon]} />
                  </svg>
                  {u.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{u.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-soft">
          ※写真はイメージです。スペース内の写真は
          <Link href="/gallery" className="text-moss underline underline-offset-4">ギャラリー</Link>
          をご覧ください。このほか、映画鑑賞・推しの上映会にもご利用いただけます（プロジェクターは有料オプション）。
        </p>
      </Section>

      {/* ギャラリー抜粋 */}
      <Section id="gallery" eyebrow="Gallery" title="内観・外観の写真" lead={`外観はレトロなビルですが、室内はリノベーション済みです。写真${GALLERY_PHOTOS.length}枚をギャラリーで公開しています。`}>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {GALLERY_PREVIEW.map((p) => (
            <li key={p.src}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 768px) 320px, 50vw" className="aspect-[4/3] w-full rounded-xl object-cover" />
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href="/gallery" className="inline-flex items-center justify-center rounded-full border border-moss px-7 py-3 font-bold text-moss transition hover:bg-moss hover:text-white">
            写真{GALLERY_PHOTOS.length}枚をすべて見る
          </Link>
        </div>
      </Section>

      {/* スペック */}
      <Section
        id="spec"
        tone="cream"
        eyebrow="Spec"
        title="スペース概要"
        lead={`${SPEC.capacityLabel}・${SPEC.areaLabel}の個室を貸切で使えます。土足OK・飲食持込可・全館禁煙です。`}
      >
        <TableWrap caption="NEST301 北浜のスペース概要">
          <tbody>
            {SPEC.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>

        <h3 className="mt-10 font-bold">ネット環境：{NETWORK.provider}</h3>
        <div className="mt-3">
          <TableWrap caption="ネット環境">
            <thead>
              <tr>
                <th scope="col">接続方法</th>
                <th scope="col">実測速度・備考</th>
              </tr>
            </thead>
            <tbody>
              {NETWORK.rows.map((n) => (
                <tr key={n.type}>
                  <th scope="row">{n.type}</th>
                  <td>
                    <span className="font-bold">{n.speed}</span>
                    <span className="block text-sm text-ink-soft">{n.note}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
      </Section>

      {/* 設備 */}
      <Section
        id="equipment"
        eyebrow="Equipment"
        title="無料設備・有料オプション"
        lead="モニター4台や電動昇降デスク、撮影用のリングライト・ミニ三脚まで無料です。プロジェクターとスクリーンは有料オプションです。"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {EQUIPMENT_FREE.map((g) => (
            <div key={g.group} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="flex items-center gap-2 font-bold">
                <span className="rounded bg-moss px-1.5 py-0.5 text-[0.7rem] text-white">無料</span>
                {g.group}
              </h3>
              <ul className="mt-3 grid gap-1.5 text-sm text-ink-soft">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-moss" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link href="/equipment" className="inline-flex items-center justify-center rounded-full border border-moss px-6 py-2.5 text-sm font-bold text-moss transition hover:bg-moss hover:text-white">
            設備の写真と詳細を見る
          </Link>
        </div>

        <h3 className="mt-10 font-bold">有料オプション</h3>
        <div className="mt-3">
          <TableWrap caption="有料オプション">
            <thead>
              <tr>
                <th scope="col">オプション</th>
                <th scope="col">仕様</th>
                <th scope="col">料金</th>
              </tr>
            </thead>
            <tbody>
              {OPTIONS_PAID.map((o) => (
                <tr key={o.name}>
                  <th scope="row">{o.name}</th>
                  <td>{o.detail}</td>
                  <td className="font-bold whitespace-nowrap">
                    {yen(o.price)}/{o.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
      </Section>

      {/* 料金 */}
      <Section
        id="price"
        tone="cream"
        eyebrow="Price"
        title="料金・割引"
        lead={`1時間${yen(PRICING.hourly)}（税込）から${PRICING.daily !== null ? `、1日貸切は${yen(PRICING.daily)}〜` : ""}です。当日予約は10%、30日以上前の予約は最大20%割引になります。`}
      >
        <p className="-mt-4 mb-6 rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink-soft">
          {PRICING_SOURCE_NOTE}
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-bold">基本料金</h3>
            <div className="mt-3">
              <TableWrap caption="基本料金">
                <tbody>
                  <tr>
                    <th scope="row">1時間</th>
                    <td className="text-lg font-bold">{yen(PRICING.hourly)}</td>
                  </tr>
                  {PRICING.daily !== null && (
                    <tr>
                      <th scope="row">1日貸切</th>
                      <td className="text-lg font-bold">{yen(PRICING.daily)}〜</td>
                    </tr>
                  )}
                  <tr>
                    <th scope="row">最低利用時間</th>
                    <td>{PRICING.minHours}時間〜</td>
                  </tr>
                  <tr>
                    <th scope="row">予約受付</th>
                    <td>{PRICING.bookAheadMonths}ヶ月先まで</td>
                  </tr>
                </tbody>
              </TableWrap>
            </div>
          </div>
          <div>
            <h3 className="font-bold">割引</h3>
            <div className="mt-3">
              <TableWrap caption="割引">
                <thead>
                  <tr>
                    <th scope="col">種類</th>
                    <th scope="col">条件</th>
                    <th scope="col">割引率</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING.discounts.map((d) => (
                    <tr key={d.condition}>
                      <th scope="row">{d.label}</th>
                      <td>{d.condition}</td>
                      <td className="font-bold text-moss">{d.rate}%OFF</td>
                    </tr>
                  ))}
                </tbody>
              </TableWrap>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <CancelPolicyChart />
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          詳しくは
          <Link href="/terms#cancel" className="font-bold text-moss underline underline-offset-4">
            キャンセルポリシー
          </Link>
          をご確認ください。料金はupnow（税込）の価格です。
        </p>
        <div className="mt-8">
          <BookingButton gaLabel="price" />
        </div>
      </Section>

      {/* レビュー */}
      <Section
        id="reviews"
        eyebrow="Reviews"
        title="お客様の声"
        lead="お客様の声は私たちの宝物。"
      >
        <div className="mb-8 max-w-3xl space-y-3 text-[0.98rem] leading-relaxed">
          <p className="font-medium">約400件の評価と、200件以上のレビューメッセージをいただいております（2026年12月時点）。</p>
          <p className="text-ink-soft">
            2021年春のオープン以来、たくさんのお客様からレビューが寄せられ、本当にありがたいことに5点満点中で平均4.9点の高評価をいただいております。このページでは、NEST301のご利用を検討されている方に参考にしていただけるよう、頂戴したすべてのレビュー文を掲載しております（もちろん、せっかくお時間をかけていただいた文章ですので、編集はいっさい行っておりません）。うれしいお言葉もイマイチな点へのご指摘も、すべてありがたいご意見として受け止め運営改善に取り組んで参りました。今後も皆さまからのご意見を元に、より使いやすく居心地のいいスペースを目指してまいります。
          </p>
        </div>
        <TableWrap caption="項目別の評価">
          <thead>
            <tr>
              <th scope="col">評価項目</th>
              <th scope="col">平均評価（5点満点）</th>
            </tr>
          </thead>
          <tbody>
            {RATING.breakdown.map((b) => (
              <tr key={b.label}>
                <th scope="row">{b.label}</th>
                <td>
                  <span className="mr-2 font-bold">{b.value.toFixed(1)}</span>
                  <Stars value={b.value} />
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>

        <h3 className="mt-10 font-bold">代表的なレビュー</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredReviews.map((r) => (
            <li key={r.id}>
              <ReviewCard review={r} clamp />
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link
            href="/reviews"
            className="inline-flex items-center justify-center rounded-full border border-moss px-7 py-3 font-bold text-moss transition hover:bg-moss hover:text-white"
          >
            すべてのレビューを見る
          </Link>
        </div>
      </Section>

      {/* アクセス */}
      <Section
        id="access"
        tone="cream"
        eyebrow="Access"
        title="アクセス"
        lead="大阪の歴史あるオフィス街、北浜。大阪メトロ堺筋線 北浜駅4番出口から徒歩5分、谷町線 天満橋駅4番出口から徒歩6分です。大型スーパー「ライフ」の正面にあります。"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <TableWrap caption="最寄り駅と徒歩時間">
              <thead>
                <tr>
                  <th scope="col">駅（路線）</th>
                  <th scope="col">徒歩</th>
                </tr>
              </thead>
              <tbody>
                {ACCESS.map((a) => (
                  <tr key={`${a.station}-${a.line}`}>
                    <th scope="row" className="!w-auto">
                      {a.station}
                      {a.exit && <span className="ml-1 text-xs font-normal">（{a.exit}）</span>}
                      <span className="block text-xs font-normal">{a.line}</span>
                    </th>
                    <td className="font-bold whitespace-nowrap">{a.minutes}分</td>
                  </tr>
                ))}
              </tbody>
            </TableWrap>
            <dl className="mt-6 grid gap-4 text-sm">
              <div>
                <dt className="font-bold">住所</dt>
                <dd className="mt-1 text-ink-soft">
                  〒{ADDRESS.postalCode} {ADDRESS.full} {ADDRESS.building}
                </dd>
              </div>
              <div>
                <dt className="font-bold">目印</dt>
                <dd className="mt-1 text-ink-soft">
                  Googleマップで「NEST301」または「ライフ天神橋店」と検索してください。{ADDRESS.buildingHint}
                </dd>
              </div>
            </dl>
            <a
              href={ADDRESS.mapUrl}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 font-bold text-moss underline underline-offset-4"
            >
              Googleマップで開く
            </a>
          </div>
          <iframe
            title="NEST301 北浜の地図"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.mapQuery)}&z=17&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-2xl border border-line bg-white"
          />
        </div>

        {/* 徒歩ルートの画像 */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          {ACCESS_IMAGES.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl border border-line bg-white">
              <figcaption className="px-5 pt-4 font-bold">{img.title}</figcaption>
              <a href={img.src} target="_blank" rel="noopener" className="block p-3">
                <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 480px, 100vw" className="h-auto w-full rounded-lg" />
              </a>
            </figure>
          ))}
        </div>

        {/* 近隣の飲食店 */}
        <h3 className="mt-12 font-bold">周辺のお店</h3>
        <p className="mt-2 text-sm text-ink-soft">大型スーパー「ライフ」正面。美味しくておしゃれな飲食店も充実しています。</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NEARBY_FOOD.map((f) => (
            <li key={f.name}>
              <a
                href={f.url}
                target="_blank"
                rel="noopener"
                className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 transition hover:border-moss"
              >
                <span>
                  <span className="block text-sm font-bold">{f.name}</span>
                  <span className="block text-xs text-ink-soft">
                    {f.genre}
                    {f.note && `・${f.note}`}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-bold text-moss">地図 →</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section id="faq" eyebrow="FAQ" title="よくある質問" lead="トイレやインターネット速度など、ご予約前によくいただく質問にお答えします。">
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {FAQS.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex items-start justify-between gap-4 px-5 py-4 font-bold sm:px-6">
                <span>
                  <span className="mr-2 text-moss">Q.</span>
                  {f.q}
                </span>
                <span aria-hidden="true" className="faq-icon mt-0.5 text-xl leading-none text-moss transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[0.95rem] whitespace-pre-line text-ink-soft sm:px-6">
                <span className="mr-2 font-bold text-wood">A.</span>
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          利用ルールの詳細は
          <Link href="/terms" className="font-bold text-moss underline underline-offset-4">
            利用規約
          </Link>
          をご覧ください。
        </p>
      </Section>

      {/* 予約導線 */}
      <section aria-labelledby="cta-title" className="bg-moss text-white">
        <Container className="py-16 text-center">
          <h2 id="cta-title" className="font-display text-2xl font-semibold sm:text-3xl">
            空き状況の確認・ご予約
          </h2>
          <p className="mt-3 text-white/85">1時間{yen(PRICING.hourly)}から、12ヶ月先までご予約いただけます。</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener"
            data-ga="booking_click"
            data-ga-label="bottom_cta"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-bold text-moss-dark transition hover:bg-moss-light"
          >
            最安価格で予約する（upnow）
          </a>
        </Container>
      </section>
    </>
  );
}
