import React from 'react';
import { FileDown, ExternalLink, FileText } from 'lucide-react';
import { VARIANT_PROFILE } from '../../data/portfolioData';

export default function ResumeDatabase() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
            05 // RESUME
          </p>
          <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Resume</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={VARIANT_PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-4 py-2 font-mono-tva text-xs text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
          >
            <ExternalLink className="h-4 w-4" />
            Open in New Tab
          </a>
          <a
            href={VARIANT_PROFILE.resumeUrl}
            download="Angeeth_Pavithran_Resume.pdf"
            className="inline-flex items-center gap-2 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-4 py-2 font-mono-tva text-xs font-bold text-[#140e09] transition hover:bg-[var(--tva-amber)]"
          >
            <FileDown className="h-4 w-4" />
            Download PDF
          </a>
        </div>
      </div>

      <div className="tva-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-4 py-2 font-mono-tva text-xs text-[var(--tva-amber)]">
          <span className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" />
            Angeeth_Pavithran_Resume.pdf
          </span>
          <span className="text-[10px] text-[var(--tva-green)]">● VERIFIED PDF</span>
        </div>

        <div className="h-[68vh] min-h-[460px] w-full bg-[#1a1410]">
          <iframe
            src={VARIANT_PROFILE.resumeUrl}
            title="Angeeth Pavithran Resume PDF Preview"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
