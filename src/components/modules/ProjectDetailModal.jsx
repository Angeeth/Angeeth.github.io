import React from 'react';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import ProjectSchematic from '../ProjectSchematic';

export default function ProjectDetailModal({ project }) {
  if (!project) return null;

  const hasDistinctDescription =
    Boolean(project.description) &&
    (project.features.length === 0 || !project.description.includes(project.features[0]));

  return (
    <div className="space-y-4">
      {/* Header stamp */}
      <div className="tva-cream-strip flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 font-mono-tva text-[10px] font-bold tracking-widest">
        <span>
          RECORD {project.branchId} // {project.category.toUpperCase()}
        </span>
        <span>CREATED {project.year.toUpperCase()}</span>
      </div>

      {/* Schematic preview */}
      <ProjectSchematic type={project.schematic} branchId={project.branchId} />

      <div>
        <h3 className="font-display-tva text-2xl font-bold text-[var(--tva-text)]">
          {project.name}
        </h3>
        {hasDistinctDescription && (
          <p className="mt-2 text-sm leading-relaxed text-[var(--tva-muted)]">
            {project.description}
          </p>
        )}
      </div>

      {/* Key Features */}
      <div className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] p-4">
        <p className="mb-2.5 font-mono-tva text-[11px] font-bold tracking-wider text-[var(--tva-amber)]">
          KEY FEATURES &amp; ARCHITECTURE
        </p>
        <ul className="space-y-2">
          {project.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-sm text-[var(--tva-text)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tva-green)]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      {project.technologies.length > 0 && (
        <div>
          <p className="mb-2 font-mono-tva text-[11px] font-bold tracking-wider text-[var(--tva-amber)]">
            TECHNOLOGIES DEPLOYED
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] px-2.5 py-1 font-mono-tva text-xs text-[var(--tva-text)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--tva-border)] pt-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-4 py-2 font-mono-tva text-xs font-bold text-[#140e09] transition hover:bg-[var(--tva-amber)]"
        >
          <Github className="h-4 w-4" />
          Open GitHub Repository
        </a>

        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-4 py-2 font-mono-tva text-xs text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
