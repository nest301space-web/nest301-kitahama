# NEST301 北浜 公式サイト（https://nest301.com）

Next.js 16（App Router）+ TypeScript + Tailwind CSS v4。全ページを静的に書き出し（`out/`）、Cloudflare Workers の静的アセットとして配信します。

## コマンド
| コマンド | 内容 |
|---|---|
| `npm install` | 依存パッケージのインストール |
| `npm run dev` | 開発サーバー（http://localhost:3000） |
| `npm run build` | レビューJSON生成 → 画像最適化（WebP） → 静的書き出し（out/） → 文字化け・NG表現チェック |
| `npm run preview` | ビルドして Cloudflare と同じ環境（wrangler dev）で確認 |
| `npm run deploy` | 手動で Cloudflare にデプロイ（通常は GitHub への push で自動デプロイ） |

## 編集する場所
| 変えたいもの | ファイル |
|---|---|
| 料金・設備・アクセス・FAQ・クーポン・連絡先など | `lib/site.ts` |
| 写真と説明文（alt） | `public/images/` と `lib/photos.ts` |
| レビュー | `data/reviews.tsv` |
| 公開URL・GA4 | Cloudflare のビルド環境変数（`.env.example` 参照） |

## 画像
`public/images/` の JPG/PNG は、ビルド時に `scripts/build-images.mjs` が複数サイズの WebP（`public/_img/`）に変換し、
`lib/image-loader.ts` が next/image から参照します（生成物は Git 管理外）。
