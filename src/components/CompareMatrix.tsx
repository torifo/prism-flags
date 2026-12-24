'use client';

import { Fragment, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Flag } from '@/data/flags';
import { toolLabel } from '@/data/tools';
import { phrases } from '@/lib/phrases';
import { ImpactMeter } from './ImpactMeter';

/** Browsers may break a line after a hyphen, which would tear `--verbose` apart. Break at spaces only. */
function Command({ syntax }: { syntax: string }) {
  return (
    <code>
      {syntax.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="whitespace-nowrap">{word}</span>
        </Fragment>
      ))}
    </code>
  );
}

export function CompareMatrix({ flag }: { flag: Flag }) {
  const availableTools = flag.tools.map(t => t.tool);
  const [selected, setSelected] = useState<Set<string>>(new Set(availableTools));

  function toggle(tool: string) {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(tool) ? next.delete(tool) : next.add(tool);
      return next;
    });
  }

  const rows = flag.tools.filter(t => selected.has(t.tool));

  return (
    <div className="compare @container">
      {/* Tool toggles (nothing to choose from when only one tool has the flag) */}
      {availableTools.length > 1 && (
        <>
          <p className="text-sm leading-6 text-dim">ツール名を押すと、表に出す・隠すを選べます。</p>
          <div role="group" aria-label="表に出すツール" className="mt-3 flex flex-wrap gap-2">
            {availableTools.map(toolId => {
              const isOn = selected.has(toolId);
              const Icon = isOn ? Check : Plus;
              return (
                <button
                  key={toolId}
                  type="button"
                  onClick={() => toggle(toolId)}
                  aria-pressed={isOn}
                  className={[
                    'press flex h-[46px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold',
                    isOn
                      ? 'border-purple bg-purple-dim text-purple-light hover:border-purple-light'
                      : 'border-line bg-surface2 text-dim hover:border-purple',
                  ].join(' ')}
                >
                  <Icon size={16} />
                  {toolLabel(toolId)}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Matrix table: rows stack when the column is narrow */}
      {rows.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-[15px] leading-7 text-dim">
          ツールを 1 つ以上選ぶと、ここに違いが並びます。
        </p>
      ) : (
        <table className="mt-4 w-full border-collapse text-left text-[15px] leading-7 @max-2xl:block">
          <thead className="@max-2xl:hidden">
            <tr className="border-b border-theme text-xs text-dim">
              {['ツール', '書き方', '動作', '影響度'].map(h => (
                <th key={h} scope="col" className="px-2 py-1.5 font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="@max-2xl:block">
            {rows.map(row => (
              <tr
                key={row.tool}
                className="border-b border-theme last:border-0 @max-2xl:grid @max-2xl:grid-cols-[1fr_auto] @max-2xl:gap-x-3 @max-2xl:py-3"
              >
                <th scope="row" className="px-2 py-2.5 font-bold text-purple-light @max-2xl:p-0">{toolLabel(row.tool)}</th>
                <td className="px-2 py-2.5 text-primary @max-2xl:col-span-2 @max-2xl:p-0"><Command syntax={row.syntax} /></td>
                <td className="px-2 py-2.5 break-keep wrap-anywhere text-dim @max-2xl:col-span-2 @max-2xl:p-0">{phrases(row.description)}</td>
                <td className="px-2 py-2.5 text-xs text-dim @max-2xl:col-start-2 @max-2xl:row-start-1 @max-2xl:self-center @max-2xl:p-0">
                  <span className="mr-2 @2xl:hidden">影響度</span>
                  <ImpactMeter impact={row.impact} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
