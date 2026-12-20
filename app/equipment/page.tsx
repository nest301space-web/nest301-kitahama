import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingButton, Container, JsonLd, TableWrap } from "@/components/ui";
import { EQUIPMENT_SHOWCASE } from "@/lib/photos";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { EQUIPMENT_DETAIL, EQUIPMENT_EXTRA, NETWORK, OPTIONS_PAID, SITE, SITE_URL, yen } from "@/lib/site";

const title = "設備・備品（モニター4台・電動昇降デスク・撮影機材）";
const description = `${SITE.name}の設備・備品一覧。モニター4台（43インチほか）、電動昇降デスク、ホワイトボード、リングライト・ミニ三脚などを無料で利用可能。Wi-Fi実測約150Mbps、有線LAN約300Mbps〜1.1Gbps。プロジェクターとスクリーンは有料オプション。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/equipment" },
  openGraph: { url: "/equipment", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-16 font-display text-2xl font-semibold sm:text-3xl">
      {children}
    </h2>
  );
}

export default function EquipmentPage() {
  const itemList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/equipment#list`,
    name: `${SITE.name}の設備・備品`,
    itemListElement: EQUIPMENT_SHOWCASE.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.name,
      description: e.note,
      image: `${SITE_URL}${e.photo.src}`,
    })),
  };

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "設備・備品", path: "/equipment" }]), itemList)} />
      <Container className="py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>設備・備品</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">設備・備品</h1>
        <p className="mt-4 max-w-3xl font-medium">
          モニター4台（43インチほか）、電動昇降デスク、ホワイトボード、撮影用のリングライト・ミニ三脚まで無料でお使いいただけます。プロジェクターとスクリーンは有料オプションです。
        </p>

        <nav aria-label="目次" className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            ["#photos", "主な設備（写真）"],
            ["#free", "備品リスト"],
            ["#options", "有料オプション"],
            ["#network", "ネット環境"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-ink-soft hover:border-moss hover:text-moss">
              {label}
            </a>
          ))}
        </nav>

        <H2 id="photos">主な設備</H2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EQUIPMENT_SHOWCASE.map((e) => (
            <li key={e.name} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Image
                src={e.photo.src}
                alt={e.photo.alt}
                width={e.photo.width}
                height={e.photo.height}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="flex items-center gap-2 font-bold">
                  <span className={`rounded px-1.5 py-0.5 text-[0.7rem] text-white ${e.paid ? "bg-wood" : "bg-moss"}`}>{e.paid ? "有料" : "無料"}</span>
                  {e.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{e.note}</p>
              </div>
            </li>
          ))}
        </ul>

        <H2 id="free">備品リスト（無料）</H2>
        <p className="mt-3 text-sm text-ink-soft">
          以下はすべて追加料金なしでご利用いただけます。移動「○」の備品は、退室時に元の場所へ戻してください。
        </p>
        <div className="mt-6 space-y-6">
          {EQUIPMENT_DETAIL.map((g) => (
            <div key={g.group}>
              <h3 className="mb-2 font-bold">{g.group}</h3>
              <div className="overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="data-table table-fixed">
                  <caption className="sr-only">{g.group}の備品と置き場所</caption>
                  <thead>
                    <tr>
                      <th scope="col">備品</th>
                      <th scope="col" className="w-[36%]">置き場所</th>
                      <th scope="col" className="w-16 text-center sm:w-20">移動</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.items.map((it) => (
                      <tr key={it.name}>
                        <td className="font-medium">{it.name}</td>
                        <td className="text-ink-soft">{it.place}</td>
                        <td className="text-center">
                          {it.movable === null ? "－" : it.movable ? <span aria-label="移動可">○</span> : <span className="text-ink-soft">不可</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <div className="grid gap-4 md:grid-cols-2">
            {EQUIPMENT_EXTRA.map((g) => (
              <div key={g.group} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="font-bold">{g.group}</h3>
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
        </div>

        <H2 id="options">有料オプション</H2>
        <div className="mt-6">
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

        <H2 id="network">ネット環境</H2>
        <p className="mt-3 font-medium">{NETWORK.provider}。オンライン配信や大容量の送受信には有線LANがおすすめです。</p>
        <div className="mt-6">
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

        <p className="mt-8 text-sm text-ink-soft">
          接続済みのケーブル・コンセントの抜き差しと、電動昇降デスクの移動はご遠慮ください（
          <Link href="/terms" className="font-bold text-moss underline underline-offset-4">
            利用規約
          </Link>
          ）。
        </p>

        <div className="mt-12 rounded-2xl bg-moss-light p-8 text-center">
          <p className="font-bold">空き状況の確認・ご予約はこちら（最安価格）</p>
          <div className="mt-4">
            <BookingButton gaLabel="equipment" />
          </div>
        </div>
      </Container>
    </>
  );
}
