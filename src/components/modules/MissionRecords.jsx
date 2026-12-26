import React from 'react';
import { Award, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_RECORDS } from '../../data/portfolioData';

export default function MissionRecords() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
          04 // EDUCATION &amp; CERTS
        </p>
        <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Education &amp; Certifications</h2>
      </div>

      {/* Certifications & Practical Trainings */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 font-mono-tva text-xs font-bold tracking-[0.18em] text-[var(--tva-amber)]">
          <Award className="h-4 w-4" />
          CERTIFICATIONS &amp; PRACTICAL TRAININGS
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="tva-panel flex flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="border border-[var(--tva-amber)] bg-[var(--tva-orange-soft)] px-2 py-0.5 font-mono-tva text-[9px] font-bold text-[var(--tva-amber)]">
                  {cert.badge}
                </span>
                <span className="flex items-center gap-1 font-mono-tva text-[10px] text-[var(--tva-dim)]">
                  <Calendar className="h-3 w-3" /> {cert.date}
                </span>
              </div>

              <h4 className="mt-3 font-display-tva text-lg font-bold text-[var(--tva-text)]">
                {cert.title}
              </h4>
              {cert.issuer && (
                <p className="mt-0.5 text-xs font-semibold text-[var(--tva-amber)]">{cert.issuer}</p>
              )}
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--tva-muted)] sm:text-sm">
                {cert.description}
              </p>
              {cert.location && (
                <p className="mt-3 flex items-center gap-1.5 border-t border-[var(--tva-border)] pt-2.5 font-mono-tva text-[10px] text-[var(--tva-dim)]">
                  <MapPin className="h-3 w-3" /> {cert.location}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Education Timeline*/}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 font-mono-tva text-xs font-bold tracking-[0.18em] text-[var(--tva-amber)]">
          <GraduationCap className="h-4 w-4" />
          ACADEMIC TIMELINE
        </h3>

        <div className="relative space-y-3 border-l-2 border-[var(--tva-border)] pl-5">
          {EDUCATION_RECORDS.map((edu, idx) => (
            <article key={edu.id} className="tva-panel relative p-4">
              <span
                className={`absolute -left-[27px] top-5 h-3.5 w-3.5 rotate-45 border-2 ${
                  idx === 0
                    ? 'border-[var(--tva-amber)] bg-[var(--tva-orange)] shadow-[0_0_10px_var(--tva-amber)]'
                    : 'border-[var(--tva-border-bright)] bg-[var(--tva-bg)]'
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tva text-xs font-bold text-[var(--tva-amber)]">
                  {edu.code} &bull; {edu.period}
                </span>
                <span className="font-mono-tva text-[10px] text-[var(--tva-green)]">
                  {edu.status}
                </span>
              </div>
              <h4 className="mt-1 font-display-tva text-lg font-bold">{edu.title}</h4>
              <p className="text-sm text-[var(--tva-muted)]">{edu.institution}</p>
              {edu.details.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {edu.details.map((d) => (
                    <span
                      key={d}
                      className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-2 py-0.5 font-mono-tva text-[10px]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
