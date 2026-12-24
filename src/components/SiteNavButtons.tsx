import { Anchor, ArrowUpRight, PenLine, Sailboat } from 'lucide-react';

const CARD = 'press relative block min-h-[108px] overflow-hidden rounded-lg border-2 no-underline hover:-translate-y-0.5';

const OPENS_OUTSIDE = (
  <ArrowUpRight size={14} role="img" aria-label="（新しいタブで開きます）" className="ml-1 inline align-[-2px]" />
);

export function SiteNavButtons() {
  return (
    <nav aria-label="姉妹サイト" className="border-t border-theme">
      <div className="wrap grid gap-3 py-5 sm:grid-cols-2">

        {/* slate-errors: chalkboard */}
        <a
          href="https://torifo.github.io/slate-errors/"
          target="_blank"
          rel="noopener noreferrer"
          className={CARD}
          style={{
            backgroundColor: '#1c2a1e',
            borderColor: '#2e3d2f',
            backgroundImage:
              'repeating-linear-gradient(180deg, transparent 0px, transparent 18px, rgba(255,255,255,0.04) 18px, rgba(255,255,255,0.04) 19px)',
          }}
        >
          {/* chalk dust */}
          <span
            className="absolute top-2 right-3 rounded-full"
            style={{ width: 50, height: 10, background: 'rgba(220,215,200,0.07)', filter: 'blur(4px)' }}
          />
          {/* error codes on the board */}
          <span
            aria-hidden="true"
            className="absolute top-2 right-3 text-xs tracking-wider"
            style={{ color: 'rgba(220,215,200,0.62)', fontFamily: 'Georgia, serif' }}
          >
            No.403 404 500
          </span>
          {/* chalk tray */}
          <span
            className="absolute inset-x-0 bottom-0"
            style={{ height: 10, background: '#3a2a1a', borderTop: '1px solid #4a3a28' }}
          />
          {/* content */}
          <span className="flex items-center gap-3 px-4 pt-8 pb-5" style={{ color: '#ddd8c4' }}>
            <PenLine size={22} strokeWidth={1.5} className="shrink-0" />
            <span>
              <span className="block text-base tracking-wider" style={{ fontFamily: 'Georgia, serif' }}>slate-errors</span>
              <span className="mt-0.5 block text-[13px] leading-5" style={{ color: '#b4b396' }}>
                放課後の黒板で、HTTPエラーを学び直す
                {OPENS_OUTSIDE}
              </span>
            </span>
          </span>
        </a>

        {/* anchor-ports: night sea */}
        <a
          href="https://torifo.github.io/anchor-ports/"
          target="_blank"
          rel="noopener noreferrer"
          className={CARD}
          style={{ borderColor: '#1a3a5c', background: 'linear-gradient(180deg, #0a1a2e 0%, #0d2a4a 45%, #0a3d6b 68%, #041828 100%)' }}
        >
          {/* stars */}
          <span className="absolute" style={{ top: 0, left: 0, right: 0, height: 36, backgroundImage: 'radial-gradient(1px 1px at 12% 25%, rgba(255,255,255,0.8) 0%, transparent 100%), radial-gradient(1px 1px at 28% 40%, rgba(255,255,255,0.5) 0%, transparent 100%), radial-gradient(1px 1px at 50% 20%, rgba(255,255,255,0.6) 0%, transparent 100%), radial-gradient(1px 1px at 88% 18%, rgba(255,255,255,0.7) 0%, transparent 100%)' }} />
          {/* moon — right side, above ship, does not overlap text */}
          <span className="absolute rounded-full" style={{ top: 9, right: 46, width: 13, height: 13, background: 'radial-gradient(circle at 38% 38%, #fef3c7, #fbbf24)', boxShadow: '0 0 8px rgba(251,191,36,0.45)' }} />
          {/* waves */}
          <span className="absolute overflow-hidden" style={{ bottom: 0, left: 0, right: 0, height: 26 }}>
            <span className="absolute" style={{ bottom: 19, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(150,210,255,0.35), rgba(200,230,255,0.55), transparent)' }} />
            <span className="absolute" style={{ bottom: 10, left: -20, right: -20, height: 20, background: 'rgba(10,60,120,0.6)', borderRadius: '50% 50% 0 0 / 10px 10px 0 0' }} />
            <span className="absolute" style={{ bottom: 5, left: -20, right: -20, height: 20, background: 'rgba(8,50,100,0.7)', borderRadius: '50% 50% 0 0 / 10px 10px 0 0' }} />
            <span className="absolute" style={{ bottom: 0, left: -20, right: -20, height: 20, background: '#041828', borderRadius: '50% 50% 0 0 / 10px 10px 0 0' }} />
          </span>
          {/* ship */}
          <Sailboat
            size={34}
            strokeWidth={1.5}
            className="absolute"
            style={{ right: 14, bottom: 14, color: '#fde8c8', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.9))' }}
          />
          {/* text — right padding keeps it off the ship */}
          <span className="relative block py-3 pr-16 pl-4">
            <span className="flex items-center gap-2 font-bold tracking-wider" style={{ color: '#93c5fd', textShadow: '0 0 10px rgba(96,165,250,0.5)' }}>
              <Anchor size={18} strokeWidth={1.75} className="shrink-0" />
              anchor-ports
            </span>
            <span className="mt-0.5 block text-[13px] leading-5" style={{ color: '#bfdbfe' }}>
              ポート番号を、停泊地に見立てて引く
              {OPENS_OUTSIDE}
            </span>
            <span className="mt-1.5 inline-block rounded-sm px-1.5 text-xs leading-5" style={{ background: 'rgba(127,29,29,0.85)', color: '#fecaca', border: '1px solid rgba(185,28,28,0.5)' }}>
              ポート番号の台帳
            </span>
          </span>
        </a>

      </div>
    </nav>
  );
}
