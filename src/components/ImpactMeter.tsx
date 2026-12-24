import type { CSSProperties } from 'react';

export function ImpactMeter({ impact }: { impact: number }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-dim">
      <span className="meter" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} data-on={i < impact || undefined} style={{ '--n': i } as CSSProperties} />
        ))}
      </span>
      {impact}/5
    </span>
  );
}
