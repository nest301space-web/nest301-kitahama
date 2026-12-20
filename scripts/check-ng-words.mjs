#!/usr/bin/env node
/**
 * サイト側の文章に NG表現 が含まれていないか検査する（npm run build の後に自動実行）
 * レビュー本文・タイトルは原文掲載のため対象外。見つかった場合は終了コード1でビルド失敗扱いにする。
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NG = ["北浜駅直結", "駅直結", "駅チカ", "駅ちか"];
const exts = [".html", ".rsc", ".body", ".json", ".txt", ".xml", ".meta"];

// 比較用に、エスケープ・空白・記号の違いを取り除く
const norm = (s) => s.replace(/\\[nrt"\\]/g, "").replace(/[\s"\\]/g, "");
const reviewTexts = JSON.parse(readFileSync(join(root, "data/reviews.json"), "utf8"))
  .flatMap((r) => [r.body, r.title].filter(Boolean))
  .map(norm);

const hits = [];
const mojibake = [];
function scan(p) {
  if (!existsSync(p)) return;
  if (statSync(p).isDirectory()) return readdirSync(p).forEach((f) => scan(join(p, f)));
  if (!exts.some((e) => p.endsWith(e))) return;
  if (/\.(png|jpe?g|ico|webp|gif|avif)\.(body|meta)$/.test(p)) return; // 画像の中身は対象外
  const raw = readFileSync(p, "utf8");
  // 文字化け（U+FFFD）の検査：サイト全体・レビューを含めてゼロであること
  if (raw.includes("\uFFFD")) mojibake.push(p.replace(root + "/", ""));
  const text = norm(raw);
  for (const w of NG) {
    let i = text.indexOf(w);
    while (i !== -1) {
      const before = text.slice(Math.max(0, i - 8), i + w.length);
      const after = text.slice(i, i + w.length + 8);
      const ctx = text.slice(Math.max(0, i - 8), i + w.length + 8);
      // 前後どちらかの文脈がレビュー原文と一致すればレビュー由来とみなす
      const fromReview = reviewTexts.some((r) => r.includes(before) || r.includes(after));
      if (!fromReview) hits.push(`${p.replace(root + "/", "")}: 「…${ctx}…」`);
      i = text.indexOf(w, i + w.length);
    }
  }
}
scan(join(root, ".next/server/app"));

if (mojibake.length) {
  console.error("✖ 文字化け（U+FFFD）が見つかりました:\n" + mojibake.map((h) => "  - " + h).join("\n"));
  process.exit(1);
}
console.log("✔ 文字化けチェック（U+FFFD）: 問題なし");

if (hits.length) {
  console.error("✖ サイト側の文章にNG表現が見つかりました:\n" + hits.map((h) => "  - " + h).join("\n"));
  process.exit(1);
}
console.log("✔ NG表現チェック（サイト側の文章）: 問題なし");
