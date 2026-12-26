import React, { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, FileDown, LayoutGrid, TerminalSquare } from 'lucide-react';
import { VARIANT_PROFILE } from '../data/portfolioData';

export default function TopStatusBar({
  onOpenMobileMenu,
  soundEnabled,
  onToggleSound,
  onSwitchStandard,
  onToggleTerminal,
}) {
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const update = () => setClock(new Date().toTimeString().slice(0, 8));
    update();
    const id = window.setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-[var(--tva-border)] bg-[var(--tva-bg-deep)]/95 px-3 backdrop-blur-md sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel)] text-[var(--tva-amber)] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 font-mono-tva text-[11px] tracking-wider">
          <span className="h-2 w-2 rounded-full bg-[var(--tva-green)] shadow-[0_0_8px_var(--tva-green)]" />
          <span className="truncate font-semibold text-[var(--tva-amber)]">
            {VARIANT_PROFILE.timelineId}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <span className="hidden border border-[var(--tva-border)] bg-[var(--tva-panel)] px-2.5 py-1 font-mono-tva text-[11px] text-[var(--tva-muted)] md:inline-block">
          {clock}
        </span>

        <button
          type="button"
          onClick={onToggleTerminal}
          className="inline-flex h-8 items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel)] px-2.5 font-mono-tva text-[11px] text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
          title="Open CLI Terminal"
        >
          <TerminalSquare className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">CLI</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex h-8 w-8 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel)] text-[var(--tva-muted)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
          title={soundEnabled ? 'Mute sound' : 'Enable sound'}
          aria-label="Toggle sound"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[var(--tva-green)]" /> : <VolumeX className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onSwitchStandard}
          className="inline-flex h-8 items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel)] px-2.5 font-mono-tva text-[11px] text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
          title="Switch to clean conventional portfolio"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Standard View</span>
        </button>

        <a
          href={VARIANT_PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-2.5 font-mono-tva text-[11px] font-bold text-[#140e09] transition hover:bg-[var(--tva-amber)]"
          title="Open Resume PDF"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Resume</span>
        </a>
      </div>
    </header>
  );
}
