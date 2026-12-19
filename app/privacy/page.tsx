import type { Metadata } from "next";
import Link from "next/link";
import { Container, JsonLd } from "@/components/ui";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { CONTACT, SITE } from "@/lib/site";

const title = "プライバシーポリシー";
const description = `${SITE.name}のプライバシーポリシー。お問い合わせ・ご予約で受け取る個人情報の取り扱いと、アクセス解析（Google アナリティクス）の利用について。`;
const ESTABLISHED = "2026年12月20日";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: `${title}｜${SITE.name}`, description },
  twitter: { title: `${title}｜${SITE.name}`, description },
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 border-b border-line pb-2 font-display text-xl font-semibold sm:text-2xl">{children}</h2>;
}

const linkCls = "font-bold text-moss underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: title, path: "/privacy" }]))} />
      <Container className="max-w-3xl py-12 sm:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-ink-soft">
          <Link href="/" className="hover:text-moss">トップ</Link> / <span>{title}</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-6 leading-relaxed">
          {SITE.name}（以下「当スペース」）は、お客様の個人情報を大切に取り扱います。当スペースのウェブサイト（以下「本サイト」）、お問い合わせ、ご予約において取得する情報の取り扱いを、以下のとおり定めます。
        </p>

        <H2>1. 取得する情報</H2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
          <li>メール・公式LINEでのお問い合わせの際にお知らせいただく、お名前、連絡先、お問い合わせ内容</li>
          <li>予約サイト（upnow、インスタベースなど）を通じたご予約の際に、各予約サイトから当スペースに提供される、お名前、連絡先、ご利用日時・人数などの予約情報</li>
          <li>本サイトの閲覧時に、Cookie などを通じて自動的に記録される情報（閲覧したページ、閲覧日時、ご利用のブラウザ・端末の種類、参照元など）</li>
        </ul>

        <H2>2. 利用目的</H2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
          <li>お問い合わせへの回答、ご連絡のため</li>
          <li>ご予約の確認、入室方法のご案内、ご利用に関するご連絡のため</li>
          <li>本サイトの利用状況を把握し、内容やサービスを改善するため</li>
        </ul>

        <H2>3. アクセス解析ツールについて</H2>
        <p className="mt-4 leading-relaxed">
          本サイトでは、Google LLC が提供するアクセス解析ツール「Google アナリティクス」を利用しています。Google アナリティクスは Cookie を使用して本サイトの利用状況に関するデータを収集しますが、このデータにお客様個人を特定する情報は含まれません。収集されたデータは Google のプライバシーポリシーに基づいて管理されます。
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            Google によるデータの使用方法：
            <a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener" className={linkCls}>
              Google のサービスを使用するサイトやアプリから収集した情報の Google による使用
            </a>
          </li>
          <li>
            データの収集を無効にする方法：お使いのブラウザで Cookie を無効にするか、
            <a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener" className={linkCls}>
              Google アナリティクス オプトアウト アドオン
            </a>
            をご利用ください。
          </li>
        </ul>

        <H2>4. 第三者への提供</H2>
        <p className="mt-4 leading-relaxed">
          当スペースは、法令に基づく場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。なお、予約サイトでご登録いただいた情報は、各予約サイトのプライバシーポリシーに従って取り扱われます。
        </p>

        <H2>5. 安全管理</H2>
        <p className="mt-4 leading-relaxed">当スペースは、取得した個人情報の漏えい、紛失、改ざんなどを防ぐため、適切な管理に努めます。</p>

        <H2>6. 開示・訂正・削除のご請求</H2>
        <p className="mt-4 leading-relaxed">
          ご本人から個人情報の開示、訂正、利用停止、削除のご請求があった場合は、ご本人であることを確認したうえで、速やかに対応いたします。下記のお問い合わせ先までご連絡ください。
        </p>

        <H2>7. プライバシーポリシーの変更</H2>
        <p className="mt-4 leading-relaxed">本ポリシーの内容は、必要に応じて変更することがあります。変更後の内容は、本ページに掲載した時点から効力を生じます。</p>

        <H2>8. お問い合わせ先</H2>
        <p className="mt-4 leading-relaxed">
          {SITE.name}
          <br />
          Mail：
          <a href={`mailto:${CONTACT.email}`} className={linkCls}>
            {CONTACT.email}
          </a>
          <br />
          公式LINE：
          <a href={CONTACT.lineUrl} target="_blank" rel="noopener" className={linkCls}>
            {CONTACT.lineId}
          </a>
        </p>

        <p className="mt-12 text-sm text-ink-soft">制定日：{ESTABLISHED}</p>
      </Container>
    </>
  );
}
