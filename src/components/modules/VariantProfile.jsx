import React from 'react';
import { MapPin, Mail, Phone, Github, Linkedin, FileDown, ShieldCheck } from 'lucide-react';
import { VARIANT_PROFILE, EDUCATION_RECORDS } from '../../data/portfolioData';

export default function VariantProfile({ onSelectModule }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
          01 // ABOUT
        </p>
        <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">About Me</h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left Profile Dossier Card */}
        <div className="tva-panel tva-panel-glow p-5 lg:col-span-5">
          <div className="overflow-hidden border-2 border-[var(--tva-amber)] bg-[#140f0c]">
            <img
              src={VARIANT_PROFILE.profileImage}
              alt="Angeeth Pavithran portrait"
              className="aspect-[4/4.1] w-full object-cover object-top"
            />
          </div>

          <h3 className="mt-4 font-display-tva text-2xl font-bold">{VARIANT_PROFILE.fullName}</h3>
          <p className="font-mono-tva text-xs tracking-wider text-[var(--tva-amber)]">
            MCA CANDIDATE
          </p>

          <div className="mt-4 space-y-2 border-t border-[var(--tva-border)] pt-4 text-sm text-[var(--tva-muted)]">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--tva-orange)]" />
              {VARIANT_PROFILE.location}
            </p>
            <a
              href={`mailto:${VARIANT_PROFILE.email}`}
              className="flex items-center gap-2 hover:text-[var(--tva-amber)]"
            >
              <Mail className="h-4 w-4 text-[var(--tva-orange)]" />
              {VARIANT_PROFILE.email}
            </a>
            <a
              href={`tel:${VARIANT_PROFILE.phoneHref}`}
              className="flex items-center gap-2 hover:text-[var(--tva-amber)]"
            >
              <Phone className="h-4 w-4 text-[var(--tva-orange)]" />
              {VARIANT_PROFILE.phone}
            </a>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={VARIANT_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3 py-1.5 font-mono-tva text-xs transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={VARIANT_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3 py-1.5 font-mono-tva text-xs transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a
              href={VARIANT_PROFILE.resumeUrl}
              download="Angeeth_Pavithran_Resume.pdf"
              className="inline-flex items-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-3 py-1.5 font-mono-tva text-xs font-bold text-[#140e09] hover:bg-[var(--tva-amber)]"
            >
              <FileDown className="h-3.5 w-3.5" /> Download CV
            </a>
          </div>
        </div>

        {/* Right Bio, Education, Interests */}
        <div className="space-y-4 lg:col-span-7">
          <div className="tva-panel p-5">
            <p className="mb-2 flex items-center gap-2 font-mono-tva text-xs font-semibold tracking-wider text-[var(--tva-amber)]">
              <ShieldCheck className="h-4 w-4 text-[var(--tva-green)]" />
              BACKGROUND &amp; SUMMARY
            </p>
            <p className="text-sm leading-relaxed text-[var(--tva-text)] sm:text-[15px]">
              {VARIANT_PROFILE.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--tva-muted)]">
              {VARIANT_PROFILE.extendedBio}
            </p>
          </div>

          {/* Education Highlights (no marks) */}
          <div className="tva-panel p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono-tva text-xs font-semibold tracking-wider text-[var(--tva-amber)]">
                EDUCATION LOG
              </p>
              <button
                type="button"
                onClick={() => onSelectModule('missions')}
                className="font-mono-tva text-[10px] text-[var(--tva-muted)] underline-offset-4 hover:text-[var(--tva-amber)] hover:underline"
              >
                View Certifications &rarr;
              </button>
            </div>
            <div className="space-y-3">
              {EDUCATION_RECORDS.map((edu) => (
                <div
                  key={edu.id}
                  className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tva text-[11px] font-semibold text-[var(--tva-amber)]">
                      {edu.period}
                    </span>
                    <span className="border border-[var(--tva-border)] px-2 py-0.5 font-mono-tva text-[10px] text-[var(--tva-green)]">
                      {edu.status}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display-tva text-base font-bold">{edu.title}</h4>
                  <p className="text-xs text-[var(--tva-muted)]">{edu.institution}</p>
                  {edu.details.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {edu.details.map((d) => (
                        <span
                          key={d}
                          className="border border-[var(--tva-border)] bg-[var(--tva-panel)] px-2 py-0.5 font-mono-tva text-[10px] text-[var(--tva-text)]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="tva-panel px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-tva text-xs font-semibold tracking-wider text-[var(--tva-amber)]">
                LANGUAGES
              </p>
              <div className="flex flex-wrap gap-2">
                {['English', 'Hindi', 'Malayalam', 'Konkani'].map((lang) => (
                  <span
                    key={lang}
                    className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-1 font-mono-tva text-xs text-[var(--tva-text)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
