import React from 'react';
import { Maximize2 } from 'lucide-react';
import { VARIANT_PROFILE } from '../data/portfolioData';

export default function ActivityLog({ minimizedWindows = [], onRestoreWindow }) {
  return (
    <footer className="sticky bottom-0 z-30 border-t border-[var(--tva-border)] bg-[var(--tva-bg-deep)]/95 px-4 py-2 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-tva text-[11px] text-[var(--tva-dim)]">
          &copy; {new Date().getFullYear()} {VARIANT_PROFILE.fullName} &bull; {VARIANT_PROFILE.location}
        </p>

        {minimizedWindows.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {minimizedWindows.map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() => onRestoreWindow(win.id)}
                className="inline-flex items-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] px-2.5 py-1 font-mono-tva text-[10px] font-semibold text-[var(--tva-amber)] transition hover:bg-[var(--tva-amber)] hover:text-[#140e09]"
              >
                <Maximize2 className="h-3 w-3" />
                {win.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
