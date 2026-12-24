import Link from 'next/link';
import { getLettersWithFlags } from '@/data/flags';

const ALL_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export function AlphabetGrid({ activeLetter }: { activeLetter?: string }) {
  const lettersWithData = getLettersWithFlags();
  const active = activeLetter?.toLowerCase();

  // Inner pages list only the letters that lead somewhere, so their content stays on a phone's first screen
  const letters = active ? lettersWithData : ALL_LETTERS;
  const Label = active ? 'p' : 'h2';

  return (
    <nav aria-labelledby="letters" className="border-b border-theme">
      <div className={`wrap ${active ? 'py-3' : 'py-5'}`}>
        <Label id="letters" className={active ? 'mb-1.5 text-xs text-dim' : 'mb-3 text-lg font-bold'}>頭文字で選ぶ</Label>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-[3px] md:grid-cols-13 md:gap-1.5">
          {letters.map(letter => {
            // No tile: a letter without flags must not look like something to press
            if (!lettersWithData.includes(letter)) {
              return (
                <span key={letter} aria-hidden="true" className="flex h-[46px] items-center justify-center text-sm text-muted">
                  {letter.toUpperCase()}
                </span>
              );
            }

            const isActive = letter === active;
            return (
              <Link
                key={letter}
                href={`/flags/${letter}/`}
                aria-label={`${letter.toUpperCase()} で始まるフラグ`}
                aria-current={isActive || undefined}
                className={[
                  'press flex h-[46px] items-center justify-center rounded-lg border font-bold no-underline',
                  isActive
                    ? 'border-purple bg-purple text-on-purple shadow-[0_0_10px_var(--purple)]'
                    : 'border-line bg-surface2 text-primary hover:border-purple hover:text-purple-light',
                ].join(' ')}
              >
                {letter.toUpperCase()}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
