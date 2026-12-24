import { AlphabetGrid } from '@/components/AlphabetGrid';
import { CompareMatrix } from '@/components/CompareMatrix';
import { FlagCard } from '@/components/FlagCard';
import { FLAGS, getFlagById, getFlagsByLetter, getLettersWithFlags } from '@/data/flags';

export const metadata = {
  title: 'PRISMFLAGS — CLI引数一般化事典',
};

export default function HomePage() {
  const toolCount = new Set(FLAGS.flatMap(f => f.tools.map(t => t.tool))).size;
  const flagCount = FLAGS.length;
  const sample = getFlagById('f', 'force')!;

  return (
    <>
      {/* Hero */}
      <div className="border-b border-theme">
        <div className="wrap py-7 text-center md:py-10">
          <h1 className="text-2xl leading-snug font-bold tracking-wide text-primary md:text-3xl">
            <span className="inline-block">CLI引数を、</span>
            <span className="inline-block"><span className="text-purple">プリズム</span>で分解する。</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[40em] text-[15px] leading-7 text-dim md:text-base md:leading-8">
            同じ <code className="whitespace-nowrap text-primary">-f</code> でも、Git では強制上書き、sed ではファイルの読み込み。1つのフラグが、ツールによってどう変わるかを見比べる事典です。
          </p>
          <p className="mt-3 flex items-baseline justify-center gap-2 text-sm text-dim">
            <span className="text-2xl font-bold text-purple">{flagCount}</span>フラグ
            <span className="mx-1">×</span>
            <span className="text-2xl font-bold text-purple">{toolCount}</span>ツール
          </p>
        </div>
      </div>

      {/* Alphabet */}
      <AlphabetGrid />

      {/* Sample comparison */}
      <section className="border-b border-theme">
        <div className="wrap py-6 md:py-8">
          <h2 className="text-lg font-bold">
            たとえば <span className="whitespace-nowrap text-purple">{sample.short} / {sample.long}</span>
          </h2>
          <CompareMatrix flag={sample} />
        </div>
      </section>

      {/* All flags */}
      <section className="wrap py-6 md:py-8">
        <h2 className="text-lg font-bold">すべてのフラグ</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {getLettersWithFlags().flatMap(getFlagsByLetter).map(flag => (
            <li key={flag.id}><FlagCard flag={flag} letter={flag.letter} /></li>
          ))}
        </ul>
      </section>
    </>
  );
}
