import React, { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import ProjectSchematic from '../ProjectSchematic';

const FILTERS = ['ALL', 'Web App', 'Mobile App', 'AI / ML', 'Game'];

export default function ProjectArchives({ onOpenProject }) {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => (p.categories || [p.category]).includes(filter));

  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
          02 // PROJECTS
        </p>
        <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Projects</h2>
      </div>

      {/* Category filter bar */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`border px-3 py-1.5 font-mono-tva text-[11px] tracking-wider transition ${
              filter === cat
                ? 'border-[var(--tva-amber)] bg-[var(--tva-orange)] font-bold text-[#140e09]'
                : 'border-[var(--tva-border)] bg-[var(--tva-panel)] text-[var(--tva-muted)] hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className="tva-panel group flex flex-col overflow-hidden transition hover:border-[var(--tva-amber)]"
          >
            <ProjectSchematic type={proj.schematic} branchId={proj.branchId} compact />

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tva text-[10px] font-bold tracking-widest text-[var(--tva-amber)]">
                  {proj.branchId} &bull; {proj.category}
                </span>
                <span className="font-mono-tva text-[10px] text-[var(--tva-green)]">
                  {proj.year}
                </span>
              </div>

              <h3 className="mt-2 font-display-tva text-lg font-bold text-[var(--tva-text)] group-hover:text-[var(--tva-amber)]">
                {proj.name}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[var(--tva-muted)] sm:text-sm">
                {proj.tagline}
              </p>

              {proj.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-2 py-0.5 font-mono-tva text-[10px] text-[var(--tva-text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between gap-2 border-t border-[var(--tva-border)] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj)}
                    className="inline-flex items-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] px-3 py-1.5 font-mono-tva text-[11px] font-semibold text-[var(--tva-amber)] transition hover:bg-[var(--tva-amber)] hover:text-[#140e09]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Inspect Record
                  </button>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tva text-[11px] text-[var(--tva-muted)] hover:text-[var(--tva-amber)]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
