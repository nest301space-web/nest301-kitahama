/**
 * 写真の登録場所
 *
 * 1. 写真を public/images/ に置く（推奨：横長 1600×1067px 前後・JPEG/WebP）
 * 2. 下の配列に追加する。alt には「何が写っているか」を具体的に書く（SEO・アクセシビリティ）
 *
 * 1枚目はトップのヒーロー画像になり、2枚目以降はギャラリーに表示されます。
 * 配列が空のあいだは、写真なしのレイアウトで表示されます。
 *
 * 例：
 * { src: "/images/room-01.jpg", alt: "木目の大型テーブルと椅子が並ぶNEST301 北浜の室内", width: 1600, height: 1067 },
 */
export type Photo = { src: string; alt: string; width: number; height: number };

export const PHOTOS: Photo[] = [];
