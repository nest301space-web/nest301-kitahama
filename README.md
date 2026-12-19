# NEST301 北浜 公式サイト

Next.js 16（App Router）+ TypeScript + Tailwind CSS v4。全ページ静的生成（SSG）。

## コマンド
| コマンド | 内容 |
|---|---|
| `npm install` | 依存パッケージのインストール |
| `npm run dev` | 開発サーバー（http://localhost:3000） |
| `npm run build` | レビューJSON再生成 → ビルド → NG表現チェック |
| `npm run reviews` | `data/reviews.tsv` から `data/reviews.json` を再生成 |

## 編集する場所
| 変えたいもの | ファイル |
|---|---|
| 料金・設備・アクセス・FAQなど事実情報 | `lib/site.ts`（ここだけで全ページ・JSON-LD・llms.txtに反映） |
| レビュー | `data/reviews.tsv` を差し替えて `npm run build` |
| トップ掲載の代表レビュー6件 | `scripts/build-reviews.mjs` の `FEATURED_IDS` |
| 写真 | `public/images/` に置き、`lib/photos.ts` に登録（1枚目＝ヒーロー） |
| 公開URL・予約URL | Vercelの環境変数（`.env.example` 参照） |

## NG表現
「北浜駅直結」「駅チカ」等はレビュー変換時に自動削除（該当レビューに「※一部表現を編集」と表示）し、
ビルド後に `scripts/check-ng-words.mjs` が成果物を検査。見つかればビルド失敗になります。

## 自動生成されるファイル
`/sitemap.xml` `/robots.txt`（GPTBot・ClaudeBot・PerplexityBot等を許可） `/llms.txt` `/opengraph-image` `/twitter-image`
