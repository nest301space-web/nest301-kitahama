#!/usr/bin/env node
/**
 * ビルド成果物と表示用データに NG表現 が含まれていないか検査する（npm run build の後に自動実行）
 * 見つかった場合は終了コード1でビルドを失敗扱いにする。
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NG = ["北浜駅直結", "駅直結", "駅チカ", "駅ちか"];
const targets = [join(root, ".next/server/app"), join(root, "data/reviews.json")];
const exts = [".html", ".rsc", ".body", ".json", ".txt", ".xml", ".meta"];

const hits = [];
function scan(p) {
  if (!existsSync(p)) return;
  if (statSync(p).isDirectory()) return readdirSync(p).forEach((f) => scan(join(p, f)));
  if (!exts.some((e) => p.endsWith(e))) return;
  const text = readFileSync(p, "utf8");
  for (const w of NG) if (text.includes(w)) hits.push(`${p.replace(root + "/", "")}: 「${w}」`);
}
targets.forEach(scan);

if (hits.length) {
  console.error("✖ NG表現が見つかりました:\n" + hits.map((h) => "  - " + h).join("\n"));
  process.exit(1);
}
console.log("✔ NG表現チェック: 問題なし");
