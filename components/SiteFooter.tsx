import Image from "next/image";
import Link from "next/link";
import { ADDRESS, BOOKING_URL, CONTACT, RATING, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white/85">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_0.9fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-white">{SITE.name}</p>
          <p className="mt-3 text-sm leading-relaxed">
            〒{ADDRESS.postalCode} {ADDRESS.full} {ADDRESS.building}
            <br />
            {ADDRESS.landmark}
          </p>
          <p className="mt-3 text-sm">北浜駅（大阪メトロ堺筋線）徒歩5分</p>
          <p className="mt-3 text-xs text-white/60">
            平均総合評価 {RATING.value} / {RATING.best}／{RATING.badges.join("／")}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-bold text-white">お問い合わせ</p>
          <dl className="mt-3 grid gap-2">
            <div>
              <dt className="inline">Mail：</dt>
              <dd className="inline">
                <a href={`mailto:${CONTACT.email}`} data-ga="contact_click" data-ga-label="mail" className="underline underline-offset-4 hover:text-white">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="inline">公式LINE：</dt>
              <dd className="inline">
                <a href={CONTACT.lineUrl} target="_blank" rel="noopener" data-ga="contact_click" data-ga-label="line" className="underline underline-offset-4 hover:text-white">
                  {CONTACT.lineId}
                </a>
              </dd>
            </div>
          </dl>
          <a href={CONTACT.lineUrl} target="_blank" rel="noopener" data-ga="contact_click" data-ga-label="line_qr" className="mt-4 inline-block rounded-lg bg-white p-2">
            <Image src={CONTACT.lineQr} alt={`NEST301 公式LINE（${CONTACT.lineId}）の友だち追加QRコード`} width={120} height={120} className="size-28" />
          </a>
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
              <Link href="/reviews" className="hover:text-white">お客様の声</Link>
            </li>
            <li>
              <Link href="/coupon" className="hover:text-white">クーポン</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">利用規約・キャンセルポリシー</Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white">プライバシーポリシー</Link>
            </li>
            <li>
              <a href={BOOKING_URL} target="_blank" rel="noopener" data-ga="booking_click" data-ga-label="footer" className="hover:text-white">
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
