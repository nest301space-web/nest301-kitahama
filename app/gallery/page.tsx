import type { Metadata } from "next";
import Link from "next/link";
import { BookingButton, Container, JsonLd } from "@/components/ui";
import { GalleryBrowser } from "./GalleryBrowser";
import { GALLERY_PHOTOS as PHOTOS } from "@/lib/photos";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { SITE, SITE_URL } from "@/lib/site";

const title = "写真ギャラリー（内観・外観）";
const description = `${SITE.name}の写真${PHOTOS.length}枚。木目とグリーンのカフェ風の内観、ビルの外観、プロジェクター上映などのイメージ写真を掲載しています。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

export default function GalleryPage() {
  const imageGallery = {
    "@type": "ImageGallery",
    "@id": `${SITE_URL}/gallery#gallery`,
    name: `${SITE.name} 写真ギャラリー`,
    about: { "@id": `${SITE_URL}/#venue` },
    image: PHOTOS.map((p) => ({ "@type": "ImageObject", contentUrl: `${SITE_URL}${p.src}`, caption: p.alt, width: p.width, height: p.height })),
  };

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "写真ギャラリー", path: "/gallery" }]), imageGallery)} />
      <Container className="py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>写真ギャラリー</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">写真ギャラリー</h1>
        <p className="mt-4 max-w-3xl font-medium">
          {SITE.name}の内観・外観・イメージ写真{PHOTOS.length}枚です。写真をタップすると拡大できます。
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          ビルの外観はレトロですが、室内はリノベーション済みです。設備・備品の写真は
          <Link href="/equipment" className="font-bold text-moss underline underline-offset-4">設備ページ</Link>
          にまとめています。
        </p>

        <div className="mt-8">
          <GalleryBrowser photos={PHOTOS} />
        </div>

        <div className="mt-12 rounded-2xl bg-moss-light p-8 text-center">
          <p className="font-bold">空き状況の確認・ご予約はこちら（最安価格）</p>
          <div className="mt-4">
            <BookingButton gaLabel="gallery" />
          </div>
        </div>
      </Container>
    </>
  );
}
