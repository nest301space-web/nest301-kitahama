import { CONTACT, COUPON, HOURS, PRICING_SOURCE_NOTE, UPNOW_URL, ACCESS, ADDRESS, BOOKING_URL, EQUIPMENT_FREE, FAQS, NETWORK, OPTIONS_PAID, PRICING, RATING, RULES, SITE, SITE_URL, SPEC, USES, yen } from "@/lib/site";

export const dynamic = "force-static";

/** AIアシスタント向けの要約（/llms.txt）。マスターデータから自動生成 */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.summary}`,
    "",
    "## 基本情報",
    `- 住所: 〒${ADDRESS.postalCode} ${ADDRESS.full} ${ADDRESS.building}（${ADDRESS.landmark}）`,
    `- 利用可能時間: ${HOURS.label}`,
    `- 定員・広さ: ${SPEC.capacityLabel}・${SPEC.areaLabel}（${SPEC.type}）`,
    `- 評価: 平均総合評価 ${RATING.value} / ${RATING.best}（${RATING.count}件・${RATING.source}実績）、${RATING.badges.join("、")}`,
    `- 項目別評価: ${RATING.breakdown.map((b) => `${b.label} ${b.value}`).join("、")}`,
    `- 予約: ${BOOKING_URL}`,
    `- お問い合わせ: メール ${CONTACT.email} ／ 公式LINE ${CONTACT.lineId}（${CONTACT.lineUrl}）`,
    "",
    "## アクセス（駅からの徒歩分数）",
    ...ACCESS.map((a) => `- ${a.station}（${a.line}${a.exit ? `・${a.exit}` : ""}）: 徒歩${a.minutes}分`),
    `- 目印: Googleマップで「NEST301」または「ライフ天神橋店」と検索。${ADDRESS.buildingHint}`,
    "",
    "## 料金",
    `- ${PRICING_SOURCE_NOTE}`,
    PRICING.daily !== null
      ? `- 1時間 ${yen(PRICING.hourly)}（税込・upnow） / 1日貸切 ${yen(PRICING.daily)}〜（最低${PRICING.minHours}時間〜、${PRICING.bookAheadMonths}ヶ月先まで予約可）`
      : `- 1時間 ${yen(PRICING.hourly)}（税込・upnow、最低${PRICING.minHours}時間〜、${PRICING.bookAheadMonths}ヶ月先まで予約可）`,
    ...PRICING.discounts.map((d) => `- ${d.label}: ${d.condition} ${d.rate}%割引`),
    `- キャンセル料（upnowからご予約の場合、基準は${PRICING.cancellationBase}）: ${PRICING.cancellation.map((c) => `${c.timing} ${c.fee}%`).join(" / ")}`,
    "",
    "## クーポン",
    `- ${COUPON.rate}%オフ（コード: ${COUPON.code}、有効期限: ${COUPON.validUntilLabel}、予約サイトupnowでのみ使用可: ${UPNOW_URL}）`,
    "",
    "## 主な利用用途",
    ...USES.map((u) => `- ${u.title}`),
    "",
    "## 設備",
    ...EQUIPMENT_FREE.map((g) => `- 無料（${g.group}）: ${g.items.join("、")}`),
    ...OPTIONS_PAID.map((o) => `- 有料: ${o.name}（${o.detail}）${yen(o.price)}/${o.unit}`),
    ...NETWORK.rows.map((n) => `- ${n.type}: ${n.speed}（${n.note}）`),
    "",
    "## 利用ルール",
    ...RULES.prohibited.map((r) => `- 禁止: ${r}`),
    ...RULES.notes.map((r) => `- ${r}`),
    "",
    "## よくある質問",
    ...FAQS.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a.replace(/\n/g, " ")}`]),
    "",
    "## ページ",
    `- [トップ](${SITE_URL}/)`,
    `- [設備・備品](${SITE_URL}/equipment)`,
    `- [写真ギャラリー](${SITE_URL}/gallery)`,
    `- [お客様の声](${SITE_URL}/reviews)`,
    `- [クーポン](${SITE_URL}/coupon)`,
    `- [プライバシーポリシー](${SITE_URL}/privacy)`,
    `- [利用規約・キャンセルポリシー](${SITE_URL}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
