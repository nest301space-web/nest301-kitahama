import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, NAV, SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE.name} トップページ`}>
          <Image src="/images/logo.png" alt="" width={36} height={36} className="size-9 rounded-full" priority />
          <span className="font-display text-xl font-semibold tracking-wide">NEST301</span>
          <span className="text-sm text-ink-soft">北浜</span>
        </Link>

        <nav aria-label="メインメニュー" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-ink-soft">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-moss">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-moss px-4 py-2 text-sm font-bold text-white transition hover:bg-moss-dark"
          >
            予約する
          </a>
          {/* モバイル用メニュー（JS不要） */}
          <details className="relative lg:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-line [&::-webkit-details-marker]:hidden">
              <span className="sr-only">メニューを開く</span>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 fill-ink">
                <path d="M3 5h14v2H3V5Zm0 4h14v2H3V9Zm0 4h14v2H3v-2Z" />
              </svg>
            </summary>
            <nav aria-label="モバイルメニュー" className="absolute right-0 mt-2 w-52 rounded-2xl border border-line bg-cream p-2 shadow-lg">
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-moss-light">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/terms" className="block rounded-lg px-3 py-2.5 text-sm hover:bg-moss-light">
                    利用規約・キャンセル
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
