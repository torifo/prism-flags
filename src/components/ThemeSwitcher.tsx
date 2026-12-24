'use client';

import { useEffect, useState } from 'react';
import { THEMES, Theme, DEFAULT_THEME, STORAGE_KEY } from '@/lib/theme';

const SWATCHES: Record<Theme, { label: string; color: string }> = {
  black:  { label: '黒', color: '#050508' },
  purple: { label: '紫', color: '#7c3aed' },
  white:  { label: '白', color: '#f8f9fc' },
};

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme | null>(null);

  // The script in <head> has already chosen the theme. Read its answer instead of localStorage,
  // which throws when the browser blocks site data and would take the whole page down.
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme | undefined) ?? DEFAULT_THEME);
  }, []);

  // The browser's address bar follows the page
  useEffect(() => {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
  }, [theme]);

  function applyTheme(t: Theme) {
    document.documentElement.setAttribute('data-theme', t);
    setTheme(t);
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {
      // Not saved: the choice still holds until the page is closed
    }
  }

  return (
    <div role="group" aria-label="画面の色" className="-mr-3 flex items-center">
      <span aria-hidden="true" className="mr-1 hidden text-xs text-dim sm:block">画面の色</span>
      {THEMES.map(t => (
        <button
          key={t}
          type="button"
          onClick={() => applyTheme(t)}
          title={SWATCHES[t].label}
          aria-label={`画面の色を${SWATCHES[t].label}にする`}
          aria-pressed={theme === t}
          className="press grid size-[46px] cursor-pointer place-items-center rounded-lg text-sm font-semibold hover:bg-purple-dim"
        >
          <span
            className={[
              'block size-5 rounded-full border-2 border-line transition-shadow duration-200',
              theme === t ? 'ring-2 ring-purple-light ring-offset-2 ring-offset-surface' : '',
            ].join(' ')}
            style={{ background: SWATCHES[t].color }}
          />
        </button>
      ))}
    </div>
  );
}
