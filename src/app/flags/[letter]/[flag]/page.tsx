import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getFlagById, getLettersWithFlags, getFlagsByLetter } from '@/data/flags';
import { AlphabetGrid } from '@/components/AlphabetGrid';
import { FlagDetail } from '@/components/FlagDetail';
import { CompareMatrix } from '@/components/CompareMatrix';
import { FlagCard } from '@/components/FlagCard';

export async function generateStaticParams() {
  return getLettersWithFlags().flatMap(letter =>
    getFlagsByLetter(letter).map(flag => ({ letter, flag: flag.id }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ letter: string; flag: string }>;
}) {
  const { letter, flag: flagId } = await params;
  const flag = getFlagById(letter, flagId);
  if (!flag) return { title: 'Not Found' };
  return {
    title: flag.long,
    description: flag.summary,
  };
}

export default async function FlagPage({
  params,
}: {
  params: Promise<{ letter: string; flag: string }>;
}) {
  const { letter, flag: flagId } = await params;
  const flag = getFlagById(letter, flagId);
  if (!flag) notFound();

  const siblings = getFlagsByLetter(letter).filter(f => f.id !== flagId);

  return (
    <>
      <AlphabetGrid activeLetter={letter} />

      <div className={`wrap grid ${siblings.length > 0 ? 'lg:grid-cols-[300px_minmax(0,1fr)]' : ''}`}>
        {/* Detail */}
        <div className={`min-w-0 pt-2 pb-6 md:pb-8 ${siblings.length > 0 ? 'lg:pl-8' : ''}`}>
          <Link
            href={`/flags/${letter}/`}
            className="press inline-flex min-h-[46px] items-center gap-2 text-sm text-dim no-underline hover:text-purple-light"
          >
            <ArrowLeft size={16} />
            {letter.toUpperCase()} のフラグ一覧
          </Link>
          <FlagDetail flag={flag} />
          <h2 className="mt-6 border-t border-theme pt-5 text-lg font-bold">ツールごとの書き方と動作</h2>
          <CompareMatrix flag={flag} />
        </div>

        {/* Other flags with the same letter: below the detail on phones, on its left on wide screens */}
        {siblings.length > 0 && (
          <aside
            aria-labelledby="siblings"
            className="border-t border-theme py-5 lg:col-start-1 lg:row-start-1 lg:border-t-0 lg:border-r lg:pr-6"
          >
            <h2 id="siblings" className="text-lg font-bold">ほかの {letter.toUpperCase()} のフラグ</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {siblings.map(f => (
                <li key={f.id}><FlagCard flag={f} letter={letter} /></li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </>
  );
}
