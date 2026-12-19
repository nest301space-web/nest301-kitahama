/**
 * 写真データ
 *
 * 写真は public/images/gallery/ に置き、下の配列に追加します。
 * alt には「何が写っているか」を具体的に書いてください（SEO・アクセシビリティ）。
 * 出典：旧公式サイト（Googleサイト）とインスタベースの掲載写真（オーナー撮影）。
 * interior-* / image-subway-* / image-gray-wall の alt は旧公式サイト「インテリア」ページのキャプション
 */
export type PhotoCategory = "interior" | "exterior" | "image" | "equipment";
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: PhotoCategory;
};

/** ギャラリーページのカテゴリ（設備・備品の写真は /equipment に掲載） */
export const PHOTO_CATEGORIES: {
  key: Exclude<PhotoCategory, "equipment">;
  label: string;
}[] = [
  { key: "interior", label: "内観" },
  { key: "exterior", label: "外観" },
  { key: "image", label: "イメージ" },
];

export const PHOTOS: Photo[] = [
  {
    src: "/images/gallery/room-tables-window.jpg",
    alt: "窓から自然光が入る室内。木目の長机2台と椅子が並び、窓際にモニター付きのデスクがある",
    width: 1920,
    height: 1324,
    category: "interior",
  },
  {
    src: "/images/gallery/room-greenery.jpg",
    alt: "天井から下がるグリーンと、窓際のワークデスク・大型モニターが見える室内",
    width: 1280,
    height: 1258,
    category: "interior",
  },
  {
    src: "/images/gallery/interior-natural-industrial.jpg",
    alt: "ナチュラル＆インダストリアルスタイル",
    width: 1920,
    height: 1457,
    category: "interior",
  },
  {
    src: "/images/gallery/interior-standing-desk.jpg",
    alt: "スタンディングワーク可能なワークデスク（電動昇降式）",
    width: 1920,
    height: 1368,
    category: "interior",
  },
  {
    src: "/images/gallery/interior-two-side-light.jpg",
    alt: "レイアウトの変更も可能",
    width: 1920,
    height: 1357,
    category: "interior",
  },
  {
    src: "/images/gallery/room-monitor-corner.jpg",
    alt: "大型モニターとハンガーラック、窓際のデスクがある室内の一角",
    width: 1920,
    height: 1494,
    category: "interior",
  },
  {
    src: "/images/gallery/room-overview.jpg",
    alt: "木と緑のあたたかみのあるインテリア",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-pendant-lights.jpg",
    alt: "ペンダントライトとグリーンの下に大型テーブルが置かれた室内",
    width: 1056,
    height: 1536,
    category: "interior",
  },
  {
    src: "/images/gallery/room-evening.jpg",
    alt: "夜の照明に照らされた大型テーブルとモニター",
    width: 1445,
    height: 1920,
    category: "interior",
  },
  {
    src: "/images/gallery/room-long-table.jpg",
    alt: "８名様着席可能なミーティングテーブル",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-table-whiteboard.jpg",
    alt: "大型テーブルの奥にホワイトボードとモニターがある室内",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-chairs.jpg",
    alt: "レイアウトの変更も可能",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-two-tables.jpg",
    alt: "レイアウトの変更も可能",
    width: 801,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-window-side.jpg",
    alt: "レイアウトの変更も可能",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-table-closeup.jpg",
    alt: "開放感のある3m超の大きな窓",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-entrance-view.jpg",
    alt: "入口側から見た室内。大型テーブルとモニター、窓際のデスク",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-night-table.jpg",
    alt: "夜に一部ライトを落とした時の雰囲気",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/room-mirror.jpg",
    alt: "大きめミラーは撮影時のチェックに最適",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/work-standing-desk.jpg",
    alt: "電動昇降デスクにモニターとノートパソコンを置いたワークスペース",
    width: 1506,
    height: 1122,
    category: "equipment",
  },
  {
    src: "/images/gallery/work-window-desk.jpg",
    alt: "窓際のワークデスクとモニター",
    width: 1072,
    height: 1536,
    category: "interior",
  },
  {
    src: "/images/gallery/work-desk-light.jpg",
    alt: "デスクライトとモニターを備えた窓際のワークデスク",
    width: 1757,
    height: 1152,
    category: "interior",
  },
  {
    src: "/images/gallery/work-table-laptop.jpg",
    alt: "大型テーブルに置いたノートパソコンと、奥のホワイトボード",
    width: 800,
    height: 600,
    category: "interior",
  },
  {
    src: "/images/gallery/work-desk-control.jpg",
    alt: "電動昇降デスクの高さ調整パネル",
    width: 899,
    height: 600,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-whiteboard-monitor.jpg",
    alt: "キャスター付きのホワイトボードと大型モニター",
    width: 1920,
    height: 1439,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-monitors.jpg",
    alt: "ラックに設置された高解像度モニター",
    width: 1280,
    height: 1782,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-video-light.jpg",
    alt: "スマートフォンを固定できるリングライト",
    width: 1380,
    height: 1920,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-tripods.jpg",
    alt: "スマートフォンや一眼レフを固定できるミニ三脚",
    width: 1920,
    height: 1394,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-mirror.jpg",
    alt: "全身が映る大型ミラー",
    width: 1380,
    height: 1920,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-echo-show.jpg",
    alt: "デスクに置かれたEcho Show 5",
    width: 1920,
    height: 1389,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-speaker.jpg",
    alt: "テーブルに置かれたスピーカー",
    width: 800,
    height: 600,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-air-purifier.jpg",
    alt: "室内の空気清浄機",
    width: 1375,
    height: 1920,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-blankets.jpg",
    alt: "かごに入ったひざ掛け（ブランケット）",
    width: 1920,
    height: 1399,
    category: "equipment",
  },
  {
    src: "/images/gallery/equip-cables.jpg",
    alt: "HDMIケーブルや変換ケーブル、スマホ充電器などの接続ケーブル類",
    width: 1364,
    height: 994,
    category: "equipment",
  },
  {
    src: "/images/gallery/screen-projection.jpg",
    alt: "プロジェクターで壁に映像を映した室内",
    width: 1920,
    height: 1315,
    category: "image",
  },
  {
    src: "/images/gallery/screen-projection-table.jpg",
    alt: "映像を投影した壁と大型テーブル",
    width: 1280,
    height: 876,
    category: "image",
  },
  {
    src: "/images/gallery/screen-projector-night.jpg",
    alt: "照明を落とした室内でのプロジェクター上映",
    width: 1920,
    height: 1389,
    category: "image",
  },
  {
    src: "/images/gallery/screen-projector-table.jpg",
    alt: "プロジェクターの大画面でプレゼンはもちろん、上映会なども",
    width: 800,
    height: 600,
    category: "equipment",
  },
  {
    src: "/images/gallery/screen-80inch.jpg",
    alt: "下ろした状態のプロジェクター用スクリーン",
    width: 800,
    height: 600,
    category: "equipment",
  },
  {
    src: "/images/gallery/detail-glass-jar.jpg",
    alt: "木目のテーブルに置かれたガラスの小物入れ",
    width: 1920,
    height: 1774,
    category: "image",
  },
  {
    src: "/images/gallery/detail-art.jpg",
    alt: "壁に飾られたカラフルなアートパネル",
    width: 1152,
    height: 1496,
    category: "image",
  },
  {
    src: "/images/gallery/detail-dried-flowers.jpg",
    alt: "グレーウォールに飾られたアートフラワー",
    width: 1280,
    height: 1258,
    category: "image",
  },
  {
    src: "/images/gallery/detail-plant.jpg",
    alt: "室内に置かれた観葉植物",
    width: 1537,
    height: 1510,
    category: "image",
  },
  {
    src: "/images/gallery/image-subway-tile-1.jpg",
    alt: "ポートレート撮影にも適したサブウェイタイルウォール①",
    width: 1280,
    height: 1708,
    category: "image",
  },
  {
    src: "/images/gallery/image-subway-tile-2.jpg",
    alt: "ポートレート撮影にも適したサブウェイタイルウォール②",
    width: 1080,
    height: 1441,
    category: "image",
  },
  {
    src: "/images/gallery/image-gray-wall.jpg",
    alt: "ポートレート撮影にも適したグレーウォール",
    width: 1280,
    height: 1707,
    category: "image",
  },
  {
    src: "/images/gallery/exterior-building.jpg",
    alt: "1階にうどん屋、2階にカレー店が入るビルの外観",
    width: 1441,
    height: 1920,
    category: "exterior",
  },
  {
    src: "/images/gallery/exterior-street.jpg",
    alt: "ライフ天神橋店の看板が見える松屋町筋の街並み",
    width: 1840,
    height: 1920,
    category: "exterior",
  },
  {
    src: "/images/gallery/exterior-door.jpg",
    alt: "NEST301の入口ドア（301号室）",
    width: 1406,
    height: 1920,
    category: "exterior",
  },
];

const bySrc = (slug: string) => {
  const p = PHOTOS.find((x) => x.src.endsWith(`/${slug}.jpg`));
  if (!p) throw new Error(`写真が見つかりません: ${slug}`);
  return p;
};

/** トップのカルーセル（表示順） */
export const HERO_TOP: Photo = {
  src: "/images/hero-top.jpg",
  alt: "NEST301のロゴと、木目の大型テーブル・天井のグリーン・大型モニターがある室内",
  width: 1920,
  height: 1297,
  category: "interior",
};

export const HERO_SLIDES: Photo[] = [
  HERO_TOP,
  ...[
    "room-tables-window",
    "room-greenery",
    "work-standing-desk",
    "screen-projection",
    "equip-whiteboard-monitor",
    "room-monitor-corner",
  ].map(bySrc),
];

/** トップのギャラリー抜粋 */
export const GALLERY_PREVIEW: Photo[] = [
  "room-pendant-lights",
  "work-window-desk",
  "room-greenery",
  "screen-projection",
  "detail-dried-flowers",
  "exterior-building",
].map(bySrc);

/** ギャラリーページに載せる写真（設備・備品以外） */
export const GALLERY_PHOTOS: Photo[] = PHOTOS.filter(
  (p) => p.category !== "equipment",
);

/** 設備ページの写真付きカード（name は lib/site.ts の設備名と一致させる） */
export const EQUIPMENT_SHOWCASE: {
  name: string;
  note: string;
  paid?: boolean;
  photo: Photo;
}[] = [
  {
    name: "電動昇降式ワークテーブル（140×60）",
    note: "立ったままでも座っても作業できる高さ調整式のデスクです。27インチモニター（LG・2K）付き。",
    photo: bySrc("work-standing-desk"),
  },
  {
    name: "モニター（4台）",
    note: "43インチ（Hisense・キャスター付き）、27インチ（LG・2K）、24インチ（BenQ・フルHD／LG・2K）の4台。資料の表示やデュアルディスプレイに。",
    photo: bySrc("equip-monitors"),
  },
  {
    name: "ホワイトボード（2台）",
    note: "会議や講座の板書に使えます。",
    photo: bySrc("equip-whiteboard-monitor"),
  },
  {
    name: "リングライト",
    note: "スマートフォンを固定して撮影・配信ができます。",
    photo: bySrc("equip-video-light"),
  },
  {
    name: "ミニ三脚（2本）",
    note: "スマホ用と一眼レフ用が各1本。",
    photo: bySrc("equip-tripods"),
  },
  {
    name: "大型ミラー（1枚）",
    note: "撮影前の身だしなみの確認やレッスンに。",
    photo: bySrc("equip-mirror"),
  },
  {
    name: "Echo Show 5",
    note: "音楽を流したり、時間を確認したりできます。",
    photo: bySrc("equip-echo-show"),
  },
  {
    name: "Bluetoothスピーカー",
    note: "上映会やBGMに使えます。",
    photo: bySrc("equip-speaker"),
  },
  {
    name: "空気清浄機",
    note: "室内の空気環境を整えます。",
    photo: bySrc("equip-air-purifier"),
  },
  {
    name: "ひざ掛け（ブランケット）",
    note: "冬場の足元の冷え対策にお使いください。",
    photo: bySrc("equip-blankets"),
  },
  {
    name: "各種接続ケーブル",
    note: "HDMI・RGBのほか、Lightning／USB Type-C－HDMI接続ケーブル、スマホ充電器もご用意しています。",
    photo: bySrc("equip-cables"),
  },
  {
    name: "プロジェクター",
    note: "エプソン EH-TW5200（フルHD）。990円/時間の有料オプションです。",
    paid: true,
    photo: bySrc("screen-projector-table"),
  },
  {
    name: "プロジェクター用スクリーン",
    note: "80インチ（4:3）。330円/時間の有料オプションです。",
    paid: true,
    photo: bySrc("screen-80inch"),
  },
];
