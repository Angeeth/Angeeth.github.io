import React from 'react';
import {
  Activity,
  User,
  FolderGit2,
  Cpu,
  Award,
  FileText,
  Mail,
  TerminalSquare,
  X,
  LayoutGrid,
} from 'lucide-react';
import { MODULES, VARIANT_PROFILE } from '../data/portfolioData';

const ICON_MAP = {
  monitor: Activity,
  profile: User,
  projects: FolderGit2,
  skills: Cpu,
  missions: Award,
  resume: FileText,
  contact: Mail,
  terminal: TerminalSquare,
};

export default function SidebarNav({
  activeModule,
  onSelectModule,
  mobileOpen,
  onCloseMobile,
  onSwitchStandard,
}) {
  const navContent = (
    <div className="flex h-full flex-col bg-[var(--tva-bg-deep)]">
      <div className="flex items-center justify-between border-b border-[var(--tva-border)] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--tva-amber)] bg-[var(--tva-orange-soft)] font-mono-tva text-[11px] font-bold text-[var(--tva-amber)]">
            TVA
          </span>
          <div className="min-w-0">
            <span className="block truncate font-display-tva text-sm font-bold text-[var(--tva-text)]">
              {VARIANT_PROFILE.shortName}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="inline-flex h-8 w-8 items-center justify-center border border-[var(--tva-border)] text-[var(--tva-muted)] lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-4" aria-label="Portfolio sections">
        <p className="mb-2 px-2 font-mono-tva text-[10px] tracking-[0.18em] text-[var(--tva-dim)]">
          SECTIONS
        </p>
        <ul className="space-y-1">
          {MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.id] || Activity;
            const isActive = activeModule === mod.id;
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectModule(mod.id);
                    onCloseMobile();
                  }}
                  className={`flex w-full items-center gap-2.5 border px-3 py-2.5 text-left transition ${
                    isActive
                      ? 'border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] text-[var(--tva-amber)]'
                      : 'border-transparent text-[var(--tva-muted)] hover:border-[var(--tva-border)] hover:bg-[var(--tva-panel)] hover:text-[var(--tva-text)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 truncate font-display-tva text-sm font-medium">
                    {mod.label}
                  </span>
                  <span className="font-mono-tva text-[10px] opacity-60">{mod.code}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[var(--tva-border)] p-3">
        <button
          type="button"
          onClick={() => {
            onSwitchStandard();
            onCloseMobile();
          }}
          className="flex w-full items-center justify-center gap-2 border border-[var(--tva-border)] bg-[var(--tva-panel)] px-3 py-2 font-mono-tva text-[11px] text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          Standard View
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden h-screen w-56 shrink-0 border-r border-[var(--tva-border)] lg:sticky lg:top-0 lg:block">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-64 border-r border-[var(--tva-amber)] shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
