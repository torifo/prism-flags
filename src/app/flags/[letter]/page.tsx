import { notFound } from 'next/navigation';
import { getFlagsByLetter, getLettersWithFlags } from '@/data/flags';
import { AlphabetGrid } from '@/components/AlphabetGrid';
import { FlagCard } from '@/components/FlagCard';

export async function generateStaticParams() {
  return getLettersWithFlags().map(letter => ({ letter }));
}

export async function generateMetadata({ params }: { params: Promise<{ letter: string }> }) {
  const { letter } = await params;
  return { title: `${letter.toUpperCase()} のフラグ一覧` };
}

export default async function LetterPage({ params }: { params: Promise<{ letter: string }> }) {
  const { letter } = await params;
  const flags = getFlagsByLetter(letter);

  if (flags.length === 0) notFound();

  return (
    <>
      <AlphabetGrid activeLetter={letter} />
      <div className="wrap py-6 md:py-8">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold md:text-3xl">{letter.toUpperCase()} のフラグ</h1>
          <p className="text-sm text-dim">{flags.length} 件</p>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {flags.map(flag => (
            <li key={flag.id}><FlagCard flag={flag} letter={letter} /></li>
          ))}
        </ul>
      </div>
    </>
  );
}
