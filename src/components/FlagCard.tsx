import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Flag } from '@/data/flags';
import { toolLabel } from '@/data/tools';
import { phrases } from '@/lib/phrases';
import { ImpactMeter } from './ImpactMeter';

export function FlagCard({ flag, letter }: { flag: Flag; letter: string }) {
  const maxImpact = Math.max(...flag.tools.map(t => t.impact));
  const displayName = flag.short ? `${flag.short} / ${flag.long}` : flag.long;

  return (
    <Link
      href={`/flags/${letter}/${flag.id}/`}
      className="press group flex h-full flex-col gap-2 rounded-lg border border-line bg-surface2 p-4 no-underline
                 hover:-translate-y-0.5 hover:border-purple"
    >
      <span className="flex items-center justify-between gap-3 text-primary">
        <span className="font-bold whitespace-nowrap">{displayName}</span>
        <ArrowRight size={18} className="shrink-0 text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-purple-light" />
      </span>
      <span className="text-[15px] leading-6 break-keep wrap-anywhere text-dim">{phrases(flag.summary)}</span>
      <span className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {flag.tools.map(t => (
          <span
            key={t.tool}
            className="rounded-sm border border-purple/40 bg-purple-dim px-1.5 text-xs leading-5 text-purple-light"
          >
            {toolLabel(t.tool)}
          </span>
        ))}
      </span>
      <span className="flex items-center gap-2 text-xs text-dim">
        最大の影響度
        <ImpactMeter impact={maxImpact} />
      </span>
    </Link>
  );
}
