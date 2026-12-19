/**
 * NEST301 北浜 マスターデータ
 * サイト上の事実情報はすべてここから参照する（ページ側で直接書かない）。
 * 情報を変更するときはこのファイルだけを編集してください。
 */

/** 公開URL（Vercelの環境変数 NEXT_PUBLIC_SITE_URL で上書き。末尾スラッシュなし） */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nest301-kitahama.vercel.app").replace(/\/$/, "");

/** 予約ページ（自社予約サイト upnow。最安価格・クーポン利用可） */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://upnow.jp/nest301/kitahama/book";

/** インスタベースの掲載ページ（評価の出典。構造化データの sameAs に使用） */
export const INSTABASE_URL = "https://www.instabase.jp/space/3559018545";

export const SITE = {
  name: "NEST301 北浜",
  nameEn: "NEST301 KITAHAMA",
  tagline: "北浜駅徒歩5分・1〜9名のカフェ風貸切レンタルスペース",
  /** ヒーロー直下のAIO向けサマリー（約100文字） */
  summary:
    "NEST301 北浜は、大阪・北浜駅から徒歩5分にある1〜9名用の貸切レンタルスペース（19㎡）です。モニター4台・高速光回線・電動昇降デスクを無料で使え、少人数の会議やテレワーク、勉強会、YouTube撮影に向いています。",
  description:
    "大阪・北浜駅徒歩5分の貸切レンタルスペース。1〜9名・19㎡、1時間1,232円から。モニター4台、実測約150MbpsのWi-Fiと有線LAN、電動昇降デスクを無料で利用可能。会議・テレワーク・勉強会・撮影に。平均評価4.9（328件）。",
} as const;

export const ADDRESS = {
  postalRegion: "大阪府",
  locality: "大阪市中央区",
  street: "東高麗橋2-1",
  full: "大阪府大阪市中央区東高麗橋2-1",
  floor: "3階",
  landmark: "ライフ天神橋店の道路を挟んだ向かい・茶色いビルの3階（松屋町筋沿い）",
  mapQuery: "NEST301",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=NEST301",
  buildingHint: "1階にハンバーガー店・うどん屋、2階にカレー店があります。",
} as const;

export const ACCESS = [
  { station: "北浜駅", line: "大阪メトロ堺筋線", minutes: 5 },
  { station: "天満橋駅", line: "大阪メトロ谷町線", minutes: 6 },
  { station: "天満橋駅", line: "京阪本線", minutes: 7 },
  { station: "淀屋橋駅", line: "大阪メトロ御堂筋線", minutes: 13 },
  { station: "大阪天満宮駅", line: "JR東西線", minutes: 13 },
] as const;

export const RATING = {
  value: 4.9,
  best: 5,
  count: 328,
  source: "インスタベース",
  breakdown: [
    { label: "チェックイン", value: 4.9 },
    { label: "スタッフ対応", value: 4.9 },
    { label: "清潔感", value: 4.9 },
    { label: "お得感", value: 4.8 },
    { label: "掲載情報の正確さ", value: 4.9 },
  ],
  badges: ["ゴールドスペース認定", "インボイス対応"],
} as const;

export const SPEC = {
  capacityMin: 1,
  capacityMax: 9,
  capacityLabel: "1〜9名（9名着席可）",
  area: 19,
  areaLabel: "19㎡",
  type: "個室・貸切タイプ",
  rows: [
    { label: "定員", value: "1〜9名（9名着席可）" },
    { label: "広さ", value: "19㎡（個室・貸切タイプ）" },
    { label: "フロア", value: "3階（エレベーターあり）" },
    { label: "土足", value: "OK（靴のまま入室できます）" },
    { label: "喫煙", value: "全館完全禁煙（敷地内・1階エントランス周辺含む）" },
    { label: "飲食", value: "持込可（飲酒・火器の使用・調理は厳禁。強い匂いの残るものはお控えください）" },
    { label: "インターネット", value: "Wi-Fi 実測約150Mbps／有線LAN 実測約300〜900Mbps" },
    { label: "入室方法", value: "現地キーボックス（詳細は予約確定後にご案内）" },
    { label: "請求書", value: "インボイス対応" },
  ],
} as const;

/** ご利用用途（例）。写真はイメージ（public/images/uses/） */
export const USES = [
  { title: "ミーティング・商談", text: "大型テーブルと高解像度モニターで、資料を映しながら打ち合わせができます。", image: "/images/uses/meeting.jpg", alt: "テーブルを囲んで打ち合わせをする人たち（イメージ）", icon: "meeting" },
  { title: "オンライン会議・面接", text: "有線LAN（実測約300〜900Mbps）とWi-Fiで、Web会議やオンライン面接に。", image: "/images/uses/online.jpg", alt: "ノートパソコンでオンライン会議をする人（イメージ）", icon: "laptop" },
  { title: "教室・ワークショップ", text: "9名着席可。土足OKで、ものづくりやカルチャー教室にも使えます。", image: "/images/uses/workshop.jpg", alt: "手に持ったフラワーアレンジメントのブーケ（イメージ）", icon: "craft" },
  { title: "サテライトオフィス・テレワーク", text: "電動昇降デスクとモニターで、1人でも長時間の作業がしやすい環境です。", image: "/images/uses/telework.jpg", alt: "ノートパソコンで作業する手元（イメージ）", icon: "board" },
  { title: "ポートレート・写真撮影", text: "グレーウォール、サブウェイタイル柄の壁などを背景に。ミラー、リングライト無料です。", image: "/images/uses/portrait.jpg", alt: "グレーの背景で撮影された女性のポートレート（イメージ）", icon: "camera" },
  { title: "動画撮影・配信", text: "YouTube撮影やライブ配信に。ミニ三脚2本・リングライトを無料で使えます。", image: "/images/uses/video.jpg", alt: "カメラ・マイク・ノートパソコンを並べた撮影セット（イメージ）", icon: "film" },
] as const;

/** キャッチコピーと紹介文（旧公式サイトのトップページより） */
export const COPY = {
  catch: ["北浜5分。", "カフェ風レンタルスペース。"],
  intro: [
    "NEST301は、クリエイティブな時間、仲間や大切な人との楽しく有意義なひとときを過ごせる「巣」のような存在になりたい、そんな想いから造られたレンタルスペースです。",
  ],
} as const;

/** 自社予約サイト（upnow）。クーポンはここでのみ使える */
export const UPNOW_URL = BOOKING_URL;

export const COUPON = {
  code: "nest1231",
  rate: 10,
  validUntil: "2026-12-31",
  validUntilLabel: "2026年12月31日",
  conditions: ["直前割・早割との併用可", "税抜2,000円以上のご予約で使えます", "期間中1回のみ使えます"],
  howTo: "当スペースの予約サイト【upnow】で予約内容を選択後、「お客様情報入力」画面でクーポンコードを入力してください。",
  notes: ["【upnow】以外の予約サイト（インスタベース、スペースマーケットなど）では使えません。"],
} as const;

export const PRICING = {
  /** upnow 基本プラン（平日・土日祝）税込 */
  hourly: 1232,
  /** upnow 1日貸切サテライトオフィスプラン（税込・〜） */
  daily: 14080,
  dailyFrom: true,
  source: "upnow",
  minHours: 1,
  bookAheadMonths: 12,
  discounts: [
    { label: "直前割", condition: "当日予約", rate: 10 },
    { label: "早割", condition: "30〜59日前", rate: 15 },
    { label: "早割", condition: "60〜360日前", rate: 20 },
  ],
  /** キャンセル料（upnowからご予約の場合）。基準はご利用日初日の開始時間、料率はご利用料金に対する割合 */
  cancellation: [
    { timing: "15日前まで", detail: "開始時間の15日前までのキャンセル", fee: 0 },
    { timing: "15日前〜8日前", detail: "開始時間の15日前を過ぎてのキャンセル", fee: 10 },
    { timing: "8日前〜3日前", detail: "開始時間の8日前を過ぎてのキャンセル", fee: 25 },
    { timing: "3日前〜2日前", detail: "開始時間の3日前を過ぎてのキャンセル", fee: 50 },
    { timing: "2日前〜1日前", detail: "開始時間の2日前を過ぎてのキャンセル", fee: 75 },
    { timing: "1日前以降", detail: "開始時間の1日前を過ぎてのキャンセル", fee: 100 },
  ],
  cancellationNote: "※upnowからご予約の場合",
  cancellationBase: "ご利用日初日の開始時間",
} as const;

export const EQUIPMENT_FREE: { group: string; items: string[] }[] = [
  {
    group: "ワーク・会議",
    items: [
      "電動昇降式ワークデスク",
      "大型テーブル（計2台）",
      "椅子（9脚）",
      "高解像度モニター（4台）",
      "HDMIケーブル（4本）",
      "RGBケーブル",
      "延長コード",
      "電源・コンセント（10口）",
      "ホワイトボード（2台）",
      "事務用備品",
    ],
  },
  {
    group: "撮影・上映",
    items: ["ビデオライト", "三脚（2本）", "姿見鏡（1枚）", "スピーカー・アンプ", "Echo Show 5", "DVD/Blu-rayプレイヤー", "アクリルパーティション（2個）"],
  },
  {
    group: "快適・安心",
    items: ["エアコン", "空気清浄機", "除菌スプレー", "ひざ掛け（ブランケット）", "防犯カメラ", "エレベーター"],
  },
  {
    group: "共用設備",
    items: ["男女別トイレ（同じ3階・ウォシュレット付・女性用前室あり）", "24時間無料ゴミ捨て場（1階北側入口コンテナ）"],
  },
];

export const OPTIONS_PAID = [
  { name: "プロジェクター", detail: "エプソン EH-TW5200（フルHD）", price: 990, unit: "時間" },
  { name: "プロジェクター用スクリーン", detail: "80インチ（4:3）", price: 330, unit: "時間" },
] as const;

export const NETWORK = {
  provider: "OCNフレッツ光コラボ（2.4GHz / 5GHz）",
  rows: [
    { type: "Wi-Fi", speed: "実測 約150Mbps", note: "最大16台接続ルーター（同時10台程度まで快適）" },
    { type: "有線LAN", speed: "実測 約300〜900Mbps", note: "青色ケーブル（東側デスク右脇・約3m）" },
  ],
} as const;

export const RULES = {
  prohibited: [
    "予約時間外の入退室（準備・片付け・清掃を含めて予約時間内にお願いします）",
    "接続済みケーブル・コンセントの抜き差し",
    "電動昇降デスクの移動",
    "デスク側の窓の開閉（換気は北側の大窓をご利用ください）",
    "喫煙（全館完全禁煙。敷地内・1階エントランス周辺を含みます）",
    "飲酒・火器の使用・調理（強い匂いの残る飲食物もお控えください）",
  ],
  notes: [
    "入室は現地のキーボックスを使います。詳細は予約確定後にご案内します。",
    "連日ご利用の場合、お荷物を置いたままにできます。",
    "飲食物の持ち込みは可能です。",
    "土足のままご入室いただけます。",
  ],
  disclaimer: [
    "連日利用時に置いたお荷物の盗難・紛失について、当スペースは責任を負いかねます（防犯カメラ録画・ALSOK契約あり）。",
  ],
} as const;

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "ビルが古いと聞きましたが、室内はきれいですか？",
    a: "ビルの外観はレトロですが、室内はリノベーション済みです。木目の家具とグリーンを使ったカフェ風の内装で、清潔感は平均4.9（インスタベース）と評価されています。",
  },
  {
    q: "冬は寒くありませんか？",
    a: "エアコンを完備し、足元用のひざ掛け（ブランケット）もご用意しています。冷えやすい方は厚手の靴下などを併用すると、より快適に過ごせます。",
  },
  {
    q: "撮影・配信のとき、外の音は入りますか？",
    a: "松屋町筋沿いのため、窓を閉めていても車の走行音がわずかに入ることがあります。ヘッドセットマイクなど口元で収音するマイクを使って配信している利用者もいます。",
  },
  {
    q: "インターネットの速度はどのくらいですか？",
    a: "光回線（OCNフレッツ光コラボ）です。Wi-Fiは実測約150Mbpsで同時10台程度まで快適、有線LANは実測約300〜900Mbpsです。オンライン配信や大容量の送受信には有線LANをおすすめします。",
  },
  {
    q: "何人まで利用できますか？",
    a: "1〜9名でご利用いただけます（9名着席可）。広さは19㎡の個室・貸切タイプです。",
  },
  {
    q: "トイレはありますか？",
    a: "お部屋を出た同じ3階に、男女別のトイレがあります（ウォシュレット付・女性用前室あり）。",
  },
  {
    q: "飲食はできますか？",
    a: "飲食物の持ち込みは可能です。ただし、飲酒・火器の使用・調理は厳禁です。強い匂いの残るものはお控えください。",
  },
  {
    q: "タバコは吸えますか？",
    a: "全館完全禁煙です。敷地内・1階エントランス周辺も含めて喫煙はできません。",
  },
  {
    q: "どうやって入室しますか？",
    a: "現地のキーボックスで入室します。詳しい方法は予約確定後にご案内します。",
  },
  {
    q: "準備や片付けの時間は予約時間に含まれますか？",
    a: "はい。準備・片付け・清掃を含めて、予約時間内に入退室をお願いしています。",
  },
  {
    q: "ゴミはどうすればよいですか？",
    a: "1階北側入口のコンテナに、24時間無料で捨てられます。",
  },
  {
    q: "連日利用する場合、荷物を置いて帰れますか？",
    a: "置いて帰ることができます。防犯カメラの録画とALSOKの契約がありますが、盗難・紛失については責任を負いかねますのでご了承ください。",
  },
  {
    q: "場所がわかりにくくないですか？",
    a: "Googleマップで「NEST301」または「ライフ天神橋店」と検索してください。ライフ天神橋店の道路を挟んだ向かいにある茶色いビルの3階です。1階にハンバーガー店・うどん屋、2階にカレー店があります。",
  },
  {
    q: "領収書・インボイスに対応していますか？",
    a: "インボイスに対応しています。",
  },
];

export const NAV = [
  { href: "/gallery", label: "写真" },
  { href: "/equipment", label: "設備" },
  { href: "/#uses", label: "利用用途" },
  { href: "/#spec", label: "スペック" },
  { href: "/#price", label: "料金" },
  { href: "/#access", label: "アクセス" },
  { href: "/reviews", label: "レビュー" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
