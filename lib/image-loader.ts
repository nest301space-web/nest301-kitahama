/**
 * 静的書き出し用の next/image ローダー
 * scripts/build-images.mjs が事前に生成した WebP（public/_img/{幅}/...）を返す。
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (/^https?:\/\//.test(src) || !/\.(jpe?g|png)$/i.test(src)) return src;
  return `/_img/${width}${src.replace(/\.(jpe?g|png)$/i, ".webp")}`;
}
