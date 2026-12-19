import data from "@/data/reviews.json";

export type CategoryKey = "meeting" | "seminar" | "shooting" | "workshop" | "telework" | "event" | "other";

export type Review = {
  id: number;
  purpose: string;
  category: CategoryKey;
  people: number | null;
  guest: string | null;
  rating: number;
  date: string | null;
  title: string | null;
  body: string;
  edited: boolean;
  featured: boolean;
};

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "meeting", label: "会議・商談・面談" },
  { key: "seminar", label: "セミナー・勉強会" },
  { key: "shooting", label: "撮影・配信・取材" },
  { key: "workshop", label: "ワークショップ・教室" },
  { key: "telework", label: "テレワーク・作業" },
  { key: "event", label: "交流会・上映会" },
  { key: "other", label: "その他" },
];

export const categoryLabel = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)?.label ?? "その他";

export const reviews = data as Review[];

export const featuredReviews = reviews.filter((r) => r.featured);

/** レビュー投稿者のアイコン（性別・年代、不明な場合は用途で選ぶ） */
export function avatarOf(r: Review): { src: string; label: string } {
  const g = r.guest ?? "";
  const age = Number(g.match(/(\d+)代/)?.[1] ?? 0);
  if (g.includes("男性")) {
    // 60代以上：髭眼鏡／50代：ネクタイ／それ以外：カジュアル3種からレビュー番号で固定的にランダム選択
    const casual = ["male-20", "male-30", "male-40"];
    const icon = age >= 60 ? "male-60" : age >= 50 ? "male-50" : casual[(r.id * 7 + 3) % casual.length];
    return { src: `/images/avatars/${icon}.png`, label: g };
  }
  if (g.includes("女性")) {
    // 20代：ポニーテール／30・40代：ボブ／それ以外：正面
    const icon = age === 20 ? "female-20" : age === 30 || age === 40 ? "female-3040" : "female-50";
    return { src: `/images/avatars/${icon}.png`, label: g };
  }
  if (r.category === "seminar") return { src: "/images/avatars/reader.png", label: "勉強会・セミナーのご利用者" };
  return { src: "/images/avatars/group.png", label: r.people ? `${r.people}名でのご利用者` : "ご利用者" };
}

export function formatDate(date: string | null) {
  if (!date) return null;
  const [y, m] = date.split("-");
  return `${y}年${Number(m)}月`;
}
