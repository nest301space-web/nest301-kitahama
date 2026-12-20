#!/usr/bin/env node
/**
 * 静的書き出し（Cloudflare 配信）用の画像最適化
 * public/images 以下の JPG/PNG を、next.config の deviceSizes / imageSizes の各幅で WebP に変換し
 * public/_img/{幅}/images/... に書き出す（lib/image-loader.ts がこの URL を返す）。
 * 生成済みで元画像より新しいファイルはスキップする。
 */
import { readdirSync, statSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../lib/image-widths.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "public/images");
const OUT = join(root, "public/_img");

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jpe?g|png)$/i.test(f)) files.push(p);
  }
})(SRC);

let made = 0;
for (const file of files) {
  const rel = relative(join(root, "public"), file).replace(/\.(jpe?g|png)$/i, ".webp");
  const srcTime = statSync(file).mtimeMs;
  for (const w of IMAGE_WIDTHS) {
    const out = join(OUT, String(w), rel);
    if (existsSync(out) && statSync(out).mtimeMs >= srcTime) continue;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    made++;
  }
}
console.log(`✔ 画像最適化: ${files.length}枚 × ${IMAGE_WIDTHS.length}サイズ（新規生成 ${made}件）`);
