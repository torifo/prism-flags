import { Flag } from '@/data/flags';
import { phrases } from '@/lib/phrases';
import { ImpactMeter } from './ImpactMeter';

const IMPACT_LABELS: Record<number, string> = {
  1: '低い — 副作用なし',
  2: 'やや低い',
  3: '中くらい',
  4: '高い — 注意',
  5: 'とても高い — 破壊的',
};

export function FlagDetail({ flag }: { flag: Flag }) {
  const maxImpact = Math.max(...flag.tools.map(t => t.impact));

  return (
    <div>
      <h1 className="text-2xl font-bold whitespace-nowrap text-primary md:text-3xl">
        {flag.short && <span>{flag.short} / </span>}
        <span className="text-purple">{flag.long}</span>
      </h1>
      <p className="mt-2 leading-7 break-keep wrap-anywhere text-dim">{phrases(flag.summary)}</p>

      {/* Impact bar */}
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-dim">
        最大の影響度
        <ImpactMeter impact={maxImpact} />
        <span>{IMPACT_LABELS[maxImpact]}</span>
      </p>
    </div>
  );
}
