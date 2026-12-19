import type { Metadata } from "next";
import Link from "next/link";
import { Container, JsonLd, TableWrap } from "@/components/ui";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { OPTIONS_PAID, PRICING, RULES, SITE, yen } from "@/lib/site";

const title = "利用規約・キャンセルポリシー";
const description = `${SITE.name}の利用規約（禁止事項・注意事項・免責事項）とキャンセルポリシー。キャンセル料は15日前まで無料、14〜4日前20%、3〜2日前50%、1日前（前日）75%、当日100%です。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-14 border-b border-line pb-2 font-display text-2xl font-semibold">
      {children}
    </h2>
  );
}

export default function TermsPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: title, path: "/terms" }]))} />
      <Container className="max-w-3xl py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>{title}</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-4 font-medium">
          {SITE.name}を気持ちよくご利用いただくためのルールです。ご予約の前にご確認ください。
        </p>

        <nav aria-label="目次" className="mt-8 rounded-2xl border border-line bg-cream p-5 text-sm">
          <ol className="grid gap-1.5">
            <li><a href="#prohibited" className="text-moss underline underline-offset-4">1. 禁止事項</a></li>
            <li><a href="#notes" className="text-moss underline underline-offset-4">2. 利用時の注意事項</a></li>
            <li><a href="#disclaimer" className="text-moss underline underline-offset-4">3. 免責事項</a></li>
            <li><a href="#fees" className="text-moss underline underline-offset-4">4. 料金・割引</a></li>
            <li><a href="#cancel" className="text-moss underline underline-offset-4">5. キャンセルポリシー</a></li>
          </ol>
        </nav>

        <H2 id="prohibited">1. 禁止事項</H2>
        <p className="mt-4 text-sm text-ink-soft">次の行為はご遠慮ください。</p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          {RULES.prohibited.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <H2 id="notes">2. 利用時の注意事項</H2>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          {RULES.notes.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <H2 id="disclaimer">3. 免責事項</H2>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          {RULES.disclaimer.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <H2 id="fees">4. 料金・割引</H2>
        <p className="mt-4 font-medium">
          基本料金は1時間{yen(PRICING.hourly)}、1日{yen(PRICING.daily)}です（最低{PRICING.minHours}時間〜、{PRICING.bookAheadMonths}ヶ月先まで予約可）。
        </p>
        <div className="mt-4">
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
                  <td>{d.rate}%</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
        <div className="mt-4">
          <TableWrap caption="有料オプション">
            <thead>
              <tr>
                <th scope="col">有料オプション</th>
                <th scope="col">料金</th>
              </tr>
            </thead>
            <tbody>
              {OPTIONS_PAID.map((o) => (
                <tr key={o.name}>
                  <th scope="row" className="!w-auto">
                    {o.name}
                    <span className="block text-xs font-normal">{o.detail}</span>
                  </th>
                  <td>
                    {yen(o.price)}/{o.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>

        <H2 id="cancel">5. キャンセルポリシー</H2>
        <p className="mt-4 font-medium">利用日の15日前まではキャンセル料はかかりません。14日前以降は、次の割合でキャンセル料が発生します。</p>
        <div className="mt-4">
          <TableWrap caption="キャンセル料">
            <thead>
              <tr>
                <th scope="col">キャンセルの時期</th>
                <th scope="col">キャンセル料</th>
              </tr>
            </thead>
            <tbody>
              {PRICING.cancellation.map((c) => (
                <tr key={c.timing}>
                  <th scope="row">{c.timing}</th>
                  <td className="font-bold">{c.fee}%</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>

        <p className="mt-12 text-sm">
          <Link href="/" className="font-bold text-moss underline underline-offset-4">
            トップページに戻る
          </Link>
        </p>
      </Container>
    </>
  );
}
