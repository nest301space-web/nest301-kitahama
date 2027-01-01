/**
 * NEST301 北浜 マスターデータ
 * サイト上の事実情報はすべてここから参照する（ページ側で直接書かない）。
 * 情報を変更するときはこのファイルだけを編集してください。
 */

/** 公開URL（Vercelの環境変数 NEXT_PUBLIC_SITE_URL で上書き。末尾スラッシュなし） */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nest301.com").replace(/\/$/, "");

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
  postalCode: "540-0039",
  street: "東高麗橋2-1",
  full: "大阪府大阪市中央区東高麗橋2-1",
  building: "ルート中之島ビル 301号室",
  floor: "3階",
  /** Googleマップに登録された店舗ピンの座標 */
  geo: { lat: 34.689008, lng: 135.511594 },
  landmark: "ライフ天神橋店の道路を挟んだ向かい・茶色いビルの3階（松屋町筋沿い）",
  /** Googleマップに登録済みの店舗名（地図埋め込み・リンクはこの名前で検索して店舗情報を表示する） */
  mapQuery: "NEST301 北浜（レンタルスペース・サテライトオフィス）",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("NEST301 北浜（レンタルスペース・サテライトオフィス）"),
  buildingHint: "1階にハンバーガー店・うどん屋、2階にカレー店があります。",
} as const;

export const ACCESS = [
  { station: "北浜駅", line: "大阪メトロ堺筋線", exit: "4番出口", minutes: 5 },
  { station: "天満橋駅", line: "大阪メトロ谷町線", exit: "4番出口", minutes: 6 },
  { station: "天満橋駅", line: "京阪本線", exit: "", minutes: 7 },
  { station: "淀屋橋駅", line: "大阪メトロ御堂筋線", exit: "", minutes: 13 },
  { station: "大阪天満宮駅", line: "JR東西線", exit: "", minutes: 13 },
] as const;

/** 近隣の飲食店（旧公式サイトのアクセスページより。閉店した店舗は掲載しない） */
export const NEARBY_FOOD = [
  { name: "CURRY＆NICE カトゥール", genre: "カレー", note: "同じビルの2階", url: "https://maps.app.goo.gl/MWor6KwtBqNqydXu8" },
  { name: "SUNNICO BURGER", genre: "ハンバーガー", note: "同じビルの1階", url: "https://maps.app.goo.gl/BaQnUnZr9N9Jz7xGA" },
  { name: "つるまる饂飩 高麗橋店", genre: "うどん", note: "同じビルの1階", url: "https://maps.app.goo.gl/u9cESpLKD7uuu67L7" },
  { name: "Dan", genre: "コーヒー", note: "", url: "https://maps.app.goo.gl/V1Sf6cbk29CV2VLL9" },
  { name: "スタンドプチ", genre: "サンドイッチ", note: "", url: "https://maps.app.goo.gl/55RiZwShGMhNwixv7" },
  { name: "まん福ベーカリー", genre: "ベーカリー", note: "", url: "https://maps.app.goo.gl/Rg9CmZBLRnA2CR9HA" },
  { name: "五感-GOKAN- 北浜本館", genre: "洋菓子", note: "", url: "https://maps.app.goo.gl/tZM2dweTZ1WaSPdw9" },
] as const;

/** アクセス案内の画像（旧公式サイトより） */
export const ACCESS_IMAGES = [
  { src: "/images/access/route-stations.png", width: 1026, height: 566, title: "各駅からの徒歩ルートと所要時間", alt: "NEST301までの各駅からの徒歩ルートと所要時間を示した地図" },
  { src: "/images/access/route-kitahama.png", width: 1322, height: 934, title: "大阪メトロ 堺筋線 北浜駅からのルート", alt: "大阪メトロ堺筋線 北浜駅からNEST301までの道順" },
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
    { label: "インターネット", value: "Wi-Fi 実測約150Mbps／有線LAN 約300Mbps〜1.1Gbps" },
    { label: "利用可能時間", value: "8:00〜24:00" },
    { label: "入室方法", value: "現地キーボックス（詳細は予約確定後にご案内）" },
    { label: "請求書", value: "インボイス対応" },
  ],
} as const;

/** ご利用用途（例）。写真はイメージ（public/images/uses/） */
export const USES = [
  { title: "ミーティング・商談", text: "大型テーブルと高解像度モニターで、資料を映しながら打ち合わせができます。", image: "/images/uses/meeting.jpg", alt: "テーブルを囲んで打ち合わせをする人たち（イメージ）", icon: "meeting" },
  { title: "オンライン会議・面接", text: "有線LAN（約300Mbps〜1.1Gbps）とWi-Fiで、Web会議やオンライン面接に。", image: "/images/uses/online.jpg", alt: "ノートパソコンでオンライン会議をする人（イメージ）", icon: "laptop" },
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
  code: "nest0331",
  rate: 10,
  validUntil: "2027-03-31",
  validUntilLabel: "2027年3月31日",
  conditions: ["直前割・早割との併用可", "税抜2,000円以上のご予約で使えます", "期間中1回のみ使えます"],
  howTo: "当スペースの予約サイト【upnow】で予約内容を選択後、「お客様情報入力」画面でクーポンコードを入力してください。",
  notes: ["【upnow】以外の予約サイト（インスタベース、スペースマーケットなど）では使えません。"],
} as const;

/** 料金の出典の注記（料金表の冒頭に表示） */
/** 営業時間（利用可能時間） */
export const HOURS = { open: "08:00", close: "24:00", label: "8:00〜24:00" } as const;

export const PRICING_SOURCE_NOTE =
  "掲載している料金・割引は、自社予約サイト「upnow」でご予約いただく場合の価格（税込）・条件です。ほかの予約サイトでは、料金・割引条件が異なる場合があります。";

export const PRICING = {
  /** upnow 基本プラン（平日・土日祝）税込 */
  hourly: 1232,
  /** upnow 1日貸切サテライトオフィスプラン（税込・〜）。一時非公開中は null（再開時は 14080 に戻す） */
  daily: null as number | null,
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

/**
 * 備品リスト（詳細）。movable: true＝移動可（退室時に元の場所へ戻す）／false＝移動不可／null＝該当なし
 * 出典：オーナー提供の備品リスト
 */
export type EquipmentItem = { name: string; place: string; movable: boolean | null };
export const EQUIPMENT_DETAIL: { group: string; items: EquipmentItem[] }[] = [
  {
    group: "オフィス家具",
    items: [
      { name: "電動昇降式ワークテーブル（140×60）", place: "東側", movable: false },
      { name: "ワークチェア（キャスター付き）1脚", place: "東側", movable: true },
      { name: "ミーティングテーブル（210×100）", place: "中央", movable: true },
      { name: "ミーティングチェア（キャスター無し）8脚", place: "中央", movable: true },
      { name: "ホワイトボード（2台）", place: "西側 or 南側壁際", movable: true },
      { name: "ハンガーラック", place: "西側壁際", movable: true },
    ],
  },
  {
    group: "ディスプレイ",
    items: [
      { name: "43インチ（キャスター付き）Hisense", place: "南側壁際", movable: true },
      { name: "27インチ（ワークデスク専用・2K解像度）LG", place: "東側デスク上", movable: false },
      { name: "24インチ（フルHD解像度）BenQ", place: "西側壁際", movable: true },
      { name: "24インチ（2K解像度）LG", place: "東側デスク横", movable: true },
    ],
  },
  {
    group: "ケーブル・電源",
    items: [
      { name: "HDMIケーブル", place: "各モニターに接続済み", movable: false },
      { name: "RGBケーブル", place: "43インチモニターに接続済み", movable: false },
      { name: "Lightning－HDMIモニター接続ケーブル（Apple純正）", place: "右上ロッカー内", movable: true },
      { name: "USB Type-C－HDMIモニター接続ケーブル", place: "右上ロッカー内", movable: true },
      { name: "スマホ充電器（iPhone・Android）", place: "右上ロッカー内", movable: true },
      { name: "電源タップ（×3）", place: "各デスク上・南側壁際", movable: false },
    ],
  },
  {
    group: "通信",
    items: [
      { name: "OCNフレッツ光コラボ 有線LAN", place: "東側デスク横", movable: false },
      { name: "OCNフレッツ光コラボ Wi-Fi 6", place: "全域", movable: null },
    ],
  },
  {
    group: "エンタメ",
    items: [
      { name: "YouTube（43インチモニター内）", place: "南側壁際", movable: null },
      { name: "Alexa（Amazon Echo Show 5）", place: "東側デスク上", movable: false },
      { name: "DVD/ブルーレイプレイヤー", place: "43インチモニターに接続済み", movable: false },
    ],
  },
  {
    group: "撮影",
    items: [
      { name: "リングライト", place: "右下ロッカー下段", movable: true },
      { name: "ミニ三脚（スマホ用・一眼レフ用 各1）", place: "右上ロッカー上段", movable: true },
    ],
  },
  {
    group: "清掃・除菌対策",
    items: [
      { name: "アルコール（手指消毒用）", place: "テーブル上", movable: true },
      { name: "ウェットティッシュ", place: "右上ロッカー下段", movable: true },
      { name: "ティッシュ", place: "右上ロッカー上段", movable: true },
      { name: "空気清浄機", place: "西側壁際", movable: true },
      { name: "アクリルパーティション（×2）", place: "右上ロッカー上段", movable: true },
    ],
  },
  {
    group: "アート",
    items: [
      { name: "静寂（by Yoheyy）※レプリカ", place: "南側壁面", movable: false },
      { name: "空（by Yoheyy）※レプリカ", place: "東側デスク左床面", movable: false },
    ],
  },
];

/** 備品リスト以外の無料設備 */
export const EQUIPMENT_EXTRA: { group: string; items: string[] }[] = [
  {
    group: "その他の備品・設備",
    items: ["大型ミラー（1枚）", "Bluetoothスピーカー", "事務用備品", "ひざ掛け（ブランケット）", "除菌スプレー", "エアコン", "防犯カメラ", "エレベーター"],
  },
  {
    group: "共用設備",
    items: ["男女別トイレ（同じ3階・ウォシュレット付・女性用前室あり）", "24時間無料ゴミ捨て場（1階北側入口コンテナ）"],
  },
];

/** トップページ・構造化データ用の要約（無料設備） */
export const EQUIPMENT_FREE: { group: string; items: string[] }[] = [
  {
    group: "ワーク・会議",
    items: [
      "電動昇降式ワークテーブル（140×60）",
      "ミーティングテーブル（210×100）",
      "椅子（9脚）",
      "モニター4台（43・27・24・24インチ）",
      "ホワイトボード（2台）",
      "各種接続ケーブル・電源タップ",
      "ハンガーラック",
      "事務用備品",
    ],
  },
  {
    group: "撮影・上映",
    items: ["リングライト", "ミニ三脚（2本）", "大型ミラー（1枚）", "Bluetoothスピーカー", "Echo Show 5", "DVD/ブルーレイプレイヤー", "YouTube（43インチモニター内）"],
  },
  {
    group: "快適・安心",
    items: ["エアコン", "空気清浄機", "アルコール・除菌スプレー", "ひざ掛け（ブランケット）", "アクリルパーティション（2個）", "防犯カメラ", "エレベーター"],
  },
  {
    group: "共用設備",
    items: ["男女別トイレ（同じ3階・ウォシュレット付・女性用前室あり）", "24時間無料ゴミ捨て場（1階北側入口コンテナ）"],
  },
];

export const OPTIONS_PAID = [
  { name: "プロジェクター", detail: "エプソン EH-TW5200（フルHD）", price: 990, unit: "回" },
  { name: "プロジェクター用スクリーン", detail: "80インチ（4:3）", price: 330, unit: "回" },
] as const;

export const NETWORK = {
  provider: "OCNフレッツ光コラボ（2.4GHz / 5GHz）",
  rows: [
    { type: "Wi-Fi 6", speed: "実測 約150Mbps", note: "最大16台接続ルーター（同時10台程度まで快適）" },
    { type: "有線LAN", speed: "約300Mbps〜1.1Gbps", note: "青色ケーブル（東側デスク右脇・約3m）" },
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
    "移動できる備品は、退室時に元の場所へ戻してください（備品ごとの可否は設備ページをご覧ください）。",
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
    q: "トイレは同じフロアにありますか？",
    a: "はい。同じ３階のフロアにございます。\n男女別の個室となっており、ウォシュレットもついております。\n女性用は鏡と手洗いのある前室があります。",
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
    q: "インターネットの速度はどのくらいですか？また、接続可能な台数は何台までですか？",
    a: "WiFiのスピードテストの結果、150Mbps前後の速度となっており、動画閲覧、配信、Web会議なども十分可能な速度です（有線LANはさらに高速化・安定します）。\n16台まで可能なルーターを設置しております。備品（モニター、アレクサ等）でいくつか使用しておりますが、10台ほどは接続可能かと思われます。",
  },
  {
    q: "有線LANは使えますか？",
    a: "青色の有線LANケーブルが東側デスクの右脇にございます。\n長さは３ｍほどありますので、中央のミーティングテーブルまで伸ばすことができます。\n有線LANの回線速度は、およそ、300Mbps〜1.1Gbpsです（端末側のネットワークカード性能等により変動します）。",
  },
  {
    q: "何時から何時まで利用できますか？",
    a: "8:00〜24:00の間でご利用いただけます。準備・片付けを含めて予約時間内にお願いしています。",
  },
  {
    q: "何人まで利用できますか？",
    a: "1〜9名でご利用いただけます（9名着席可）。広さは19㎡の個室・貸切タイプです。",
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
    q: "ビルが古いようですが、室内はきれいですか？",
    a: "ビルの外観はレトロですが、室内はリノベーション済みです。木目の家具とグリーンを使ったカフェ風の内装で、清潔感は平均4.9（インスタベース）と評価されています。",
  },
  {
    q: "場所がわかりにくくないですか？",
    a: "Googleマップで「NEST301」または「ライフ天神橋店」と検索してください。ライフ天神橋店の道路を挟んだ向かいにある茶色いビルの3階です。1階にハンバーガー店・うどん屋、2階にカレー店があります。",
  },
  {
    q: "連日利用する場合、荷物を置いて帰れますか？",
    a: "置いて帰ることができます。防犯カメラの録画とALSOKの契約がありますが、盗難・紛失については責任を負いかねますのでご了承ください。",
  },
  {
    q: "ブラインドの使い方を教えてください。",
    a: "羽をパタパタしたいときは、左側のヒモどちらかを引っ張ってください。\nブラインドを上げて固定したいときは、右側のヒモを２本とも持って、右に30～45度ほど傾けながら引っ張ってから離してください。",
  },
  {
    q: "領収書・インボイスに対応していますか？",
    a: "インボイスに対応しています。",
  },
];

/** お問い合わせ先（旧公式サイトより） */
export const CONTACT = {
  email: "nest301space@gmail.com",
  lineId: "@134fiasv",
  lineUrl: "https://line.me/R/ti/p/%40134fiasv",
  lineQr: "/images/line-qr.png",
} as const;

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
