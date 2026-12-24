import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'ページが見つかりません' };

export default function NotFound() {
  return (
    <div className="wrap py-16 text-center">
      <h1 className="text-2xl font-bold">
        <span className="inline-block">このページは</span>
        <span className="inline-block">見つかりません</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[32em] text-[15px] leading-7 text-dim">
        アドレスが違うか、まだ載せていないフラグです。トップの頭文字から選び直せます。
      </p>
      <Link
        href="/"
        className="press mt-6 inline-flex h-[46px] items-center rounded-lg bg-purple px-5 font-semibold text-on-purple no-underline"
      >
        トップへ戻る
      </Link>
    </div>
  );
}
