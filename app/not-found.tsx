import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">ページが見つかりません</h1>
      <p className="mt-4 text-ink-soft">URLが変更されたか、削除された可能性があります。</p>
      <Link href="/" className="mt-8 inline-block font-bold text-moss underline underline-offset-4">
        トップページへ
      </Link>
    </Container>
  );
}
