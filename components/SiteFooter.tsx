import Link from "next/link";
import { ADDRESS, BOOKING_URL, RATING, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white/85">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-white">{SITE.name}</p>
          <p className="mt-3 text-sm leading-relaxed">
            {ADDRESS.full}
            <br />
            {ADDRESS.landmark}
          </p>
          <p className="mt-3 text-sm">北浜駅（大阪メトロ堺筋線）徒歩5分</p>
          <p className="mt-3 text-xs text-white/60">
            平均総合評価 {RATING.value} / {RATING.best}（{RATING.count}件・{RATING.source}実績）／{RATING.badges.join("／")}
          </p>
        </div>
        <nav aria-label="フッターメニュー">
          <ul className="grid gap-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">トップ</Link>
            </li>
            <li>
              <Link href="/equipment" className="hover:text-white">設備・備品</Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-white">写真ギャラリー</Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-white">利用者レビュー</Link>
            </li>
            <li>
              <Link href="/coupon" className="hover:text-white">クーポン</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">利用規約・キャンセルポリシー</Link>
            </li>
            <li>
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="hover:text-white">
                予約ページ（upnow・最安価格）
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-white/50">© {SITE.name}</p>
    </footer>
  );
}
