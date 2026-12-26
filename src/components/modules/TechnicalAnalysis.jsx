import React from 'react';
import { Code2, Wrench, Database, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const ICON_MAP = {
  languages: Code2,
  tools: Wrench,
  databases: Database,
  concepts: Cpu,
};

export default function TechnicalAnalysis() {
  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
          03 // SKILLS
        </p>
        <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Technical Skills</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.id] || Cpu;
          return (
            <section key={cat.id} className="tva-panel flex flex-col p-5">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--tva-border)] pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] text-[var(--tva-amber)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono-tva text-[10px] tracking-widest text-[var(--tva-dim)]">
                      {cat.code}
                    </span>
                    <h3 className="font-display-tva text-lg font-bold">{cat.title}</h3>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 font-mono-tva text-[10px] text-[var(--tva-green)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--tva-green)]" />
                  {cat.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-2 transition hover:border-[var(--tva-amber)]"
                  >
                    <span className="text-sm font-medium text-[var(--tva-text)]">{item.name}</span>
                    <span className="shrink-0 font-mono-tva text-[9px] tracking-wider text-[var(--tva-amber)]">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
