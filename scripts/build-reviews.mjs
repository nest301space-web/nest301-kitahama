#!/usr/bin/env node
/**
 * data/reviews.tsv → data/reviews.json 変換スクリプト
 *
 *   npm run reviews
 *
 * - ダブルクォートで囲まれた改行入りセル（TSV）に対応
 * - 用途を7カテゴリに分類
 * - NG表現（サイト掲載不可の表現）は本文・タイトルから削除し、edited フラグを立てる
 * - 代表レビュー（トップ掲載6件）に featured フラグを立てる
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "data/reviews.tsv");
const OUT = join(root, "data/reviews.json");

/** トップページに掲載する代表レビュー（ホスピタリティ / 事前空調 / 設備 / 高速回線） */
const FEATURED_IDS = [63, 85, 59, 51, 115, 10];

/** サイトに掲載できない表現。該当箇所は削除し「一部表現を編集」と表示する */
const NG_PATTERN = /(北浜駅直結|駅直結|駅チカ|駅ちか)[、。,，でな！!]?/g;

/** 用途（インスタベースの用途名）→ サイト上のカテゴリ */
const CATEGORY_MAP = {
  meeting: ["会議・商談", "会議・打ち合わせ", "ビジネス", "その他のビジネス", "オフサイトミーティング", "面接・試験", "面接・面談"],
  seminar: ["自習・勉強会", "勉強・読書", "その他の勉強・読書", "読書会", "勉強会・セミナー", "セミナー・研修", "オンラインセミナー", "資格・試験対策教室"],
  shooting: ["撮影・収録", "動画撮影", "スタジオ撮影", "ポートレート", "撮影・配信", "商品撮影・物撮り", "インタビュー・収録", "インタビュー・取材"],
  workshop: ["ワークショップ", "レッスン・講座", "その他のレッスン・講座", "メイク", "占い", "カウンセリング"],
  telework: ["テレワーク", "作業"],
  event: ["上映会・映画鑑賞", "趣味・遊び", "オフ会・交流会", "交流会・ミートアップ", "その他のビジネスイベント"],
};

function categoryOf(purpose) {
  for (const [key, list] of Object.entries(CATEGORY_MAP)) {
    if (list.includes(purpose)) return key;
  }
  return "other";
}

/** RFC4180風のTSVパーサ（クォート内の改行・"" エスケープに対応） */
function parseTsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else inQuotes = false;
      } else cell += c;
      continue;
    }
    if (c === '"' && cell === "") inQuotes = true;
    else if (c === "\t") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

function clean(s) {
  const decoded = decode(s).replace(/\r/g, "").trim();
  const replaced = decoded.replace(NG_PATTERN, "").replace(/\n{3,}/g, "\n\n").trim();
  return { text: replaced, edited: replaced !== decoded };
}

function pick(meta, label) {
  const m = meta.match(new RegExp(`${label}：([^　\\s]+)`));
  return m ? m[1] : null;
}

const rows = parseTsv(readFileSync(SRC, "utf8")).slice(1).filter((r) => r.length >= 4 && /^\d+$/.test(r[0].trim()));

const reviews = rows.map(([no, meta, rawTitle, rawBody]) => {
  const id = Number(no.trim());
  const m = meta.replace(/\s+/g, "　");
  const purpose = pick(m, "用途") ?? "その他";
  const peopleRaw = pick(m, "人数");
  const people = peopleRaw && /\d/.test(peopleRaw) ? Number(peopleRaw.match(/\d+/)[0]) : null;
  const guestRaw = pick(m, "ゲスト");
  const guest = guestRaw && guestRaw !== "－" ? meta.match(/ゲスト：([^　]+?)(?:　|$)/)?.[1]?.replace(/\s+/g, " ").trim() ?? null : null;
  const rating = Number(m.match(/評価：(\d)点/)?.[1] ?? 0);
  const ym = m.match(/(\d{4})[年/](\d{1,2})/);
  const date = ym ? `${ym[1]}-${ym[2].padStart(2, "0")}` : null;

  const body = clean(rawBody);
  const titleClean = clean(rawTitle);
  // 「…」「...」で切れているタイトルは本文冒頭の重複なので表示しない
  const truncated = /(…|\.\.\.)$/.test(titleClean.text);
  const generic = ["スペースの感想"].includes(titleClean.text);
  const title = truncated || generic || titleClean.text === body.text ? null : titleClean.text;

  return {
    id,
    purpose,
    category: categoryOf(purpose),
    people,
    guest,
    rating,
    date,
    title,
    body: body.text,
    edited: body.edited || titleClean.edited,
    featured: FEATURED_IDS.includes(id),
  };
});

reviews.sort((a, b) => a.id - b.id);

const featuredMissing = FEATURED_IDS.filter((id) => !reviews.find((r) => r.id === id));
if (featuredMissing.length) throw new Error(`代表レビューが見つかりません: ${featuredMissing.join(",")}`);

writeFileSync(OUT, JSON.stringify(reviews, null, 2) + "\n");

const byCat = reviews.reduce((acc, r) => ((acc[r.category] = (acc[r.category] ?? 0) + 1), acc), {});
console.log(`✔ ${reviews.length}件を書き出しました → data/reviews.json`);
console.log("  カテゴリ別:", byCat);
console.log("  表現を編集したレビュー:", reviews.filter((r) => r.edited).map((r) => `No.${r.id}`).join(", ") || "なし");
