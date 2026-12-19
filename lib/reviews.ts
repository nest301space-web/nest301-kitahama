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

export function formatDate(date: string | null) {
  if (!date) return null;
  const [y, m] = date.split("-");
  return `${y}年${Number(m)}月`;
}
