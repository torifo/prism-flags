import type { Metadata } from 'next';
import './globals.css';
import { FlagTriangleRight } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { SiteNavButtons } from '@/components/SiteNavButtons';
import { themeInitScript } from '@/lib/theme';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { default: 'PRISMFLAGS', template: '%s | PRISMFLAGS' },
  description: 'CLI引数一般化事典 — 1つのフラグが、ツールによってどう変わるか。Git・Docker・npm などのツールで見比べます。',
  openGraph: {
    type: 'website',
    siteName: 'PRISMFLAGS',
    locale: 'ja_JP',
    images: [{ url: 'https://torifo.github.io/prism-flags/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* Written by hand: Next's `viewport` would put the default colour back on every navigation */}
        <meta name="theme-color" content="#050508" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="fixed top-1 left-3 z-20 flex h-[46px] -translate-y-20 items-center rounded-lg bg-purple px-4 font-semibold text-on-purple focus:translate-y-0"
        >
          本文へ
        </a>

        <header className="border-b border-theme sticky top-0 bg-surface z-10">
          <div className="wrap flex items-center justify-between py-1">
            <Link href="/" aria-label="PRISMFLAGS トップへ" className="press flex h-[46px] items-center gap-2 no-underline">
              <FlagTriangleRight size={22} className="fill-purple-dim text-purple" />
              <span className="font-bold tracking-wide text-primary">
                <span className="text-purple">PRISM</span>FLAGS
                <sup className="ml-0.5 text-xs text-purple-light">β</sup>
              </span>
            </Link>
            <ThemeSwitcher />
          </div>
        </header>

        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>

        <SiteNavButtons />
      </body>
    </html>
  );
}
