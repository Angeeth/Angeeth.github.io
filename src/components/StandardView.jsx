import React from 'react';
import {
  Terminal,
  Github,
  Linkedin,
  Mail,
  FileDown,
  MapPin,
  Phone,
  ArrowUpRight,
  Award,
  GraduationCap,
} from 'lucide-react';
import {
  VARIANT_PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  EDUCATION_RECORDS,
  CERTIFICATIONS,
} from '../data/portfolioData';

const STANDARD_FEATURED_IDS = [
  'cloud-ide',
  'ecommerce-system',
  'movie-recommender',
  'rfid-attendance',
];

export default function StandardView({ onSwitchTva }) {
  const featuredProjects = STANDARD_FEATURED_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter(Boolean);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1c1917]">
      {/* Clean Sticky Nav */}
      <header className="sticky top-0 z-40 border-b border-[#1c1917] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#std-top" className="font-display-tva text-lg font-bold tracking-tight text-[#1c1917]">
            Angeeth Pavithran
          </a>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-5 text-sm font-medium text-[#44403c] md:flex">
              <a href="#std-projects" className="transition hover:text-[#c44f0d]">Projects</a>
              <a href="#std-skills" className="transition hover:text-[#c44f0d]">Skills</a>
              <a href="#std-education" className="transition hover:text-[#c44f0d]">Education</a>
              <a href="#std-contact" className="transition hover:text-[#c44f0d]">Contact</a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSwitchTva}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1c1917] bg-[#1c1917] px-3 py-1.5 font-mono-tva text-xs font-semibold text-[#f5a623] transition hover:bg-[#292524]"
              >
                <Terminal className="h-3.5 w-3.5" />
                TVA Mode
              </button>
              <a
                href={VARIANT_PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1c1917] bg-[#c44f0d] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#a64209]"
              >
                <FileDown className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="std-top" className="mx-auto max-w-6xl scroll-mt-24 space-y-20 px-4 py-12 sm:px-6 sm:py-16">
        {/* Hero */}
        <section className="grid items-center gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-8">
            <span className="inline-block rounded-full border border-[#c44f0d]/70 bg-[#fef3e6] px-3 py-1 text-xs font-semibold text-[#c44f0d]">
              MCA Student &bull; Goa University
            </span>
            <h1 className="font-display-tva text-4xl font-bold tracking-tight text-[#1c1917] sm:text-5xl">
              {VARIANT_PROFILE.fullName}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#44403c] sm:text-lg">
              {VARIANT_PROFILE.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#std-projects"
                className="rounded-md border border-[#1c1917] bg-[#1c1917] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#292524]"
              >
                View Projects
              </a>
              <a
                href={VARIANT_PROFILE.resumeUrl}
                download="Angeeth_Pavithran_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[#1c1917] bg-white px-5 py-2.5 text-sm font-semibold text-[#1c1917] transition hover:border-[#c44f0d] hover:text-[#c44f0d]"
              >
                <FileDown className="h-4 w-4" /> Download Resume
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#44403c]">
              <a href={VARIANT_PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-[#c44f0d]">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href={VARIANT_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-[#c44f0d]">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={`mailto:${VARIANT_PROFILE.email}`} className="inline-flex items-center gap-1.5 transition hover:text-[#c44f0d]">
                <Mail className="h-4 w-4" /> {VARIANT_PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#c44f0d]" /> {VARIANT_PROFILE.location}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#1c1917] bg-white shadow-md">
              <img
                src={VARIANT_PROFILE.profileImage}
                alt="Angeeth Pavithran"
                className="aspect-[4/4.3] w-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="std-projects" className="scroll-mt-24 space-y-6">
          <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col rounded-xl border border-[#1c1917] bg-white p-5 shadow-xs transition hover:border-[#c44f0d] hover:shadow-md"
              >
                <span className="text-xs font-semibold text-[#c44f0d]">{proj.category}</span>
                <h3 className="mt-1 font-display-tva text-lg font-bold transition group-hover:text-[#c44f0d]">
                  {proj.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#44403c]">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#57534e] bg-[#faf9f6] px-2 py-0.5 text-xs font-medium text-[#1c1917]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-4">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center gap-1 border-t border-[#1c1917]/20 pt-3 text-sm font-semibold text-[#c44f0d] hover:underline"
                  >
                    View GitHub Repository <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="std-skills" className="scroll-mt-24 space-y-6">
          <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Technical Skills</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-[#1c1917] bg-white p-5 shadow-xs transition hover:border-[#c44f0d]"
              >
                <h3 className="font-display-tva text-base font-bold text-[#1c1917]">{cat.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item.name}
                      className="rounded-md border border-[#57534e] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#1c1917] transition hover:border-[#c44f0d] hover:text-[#c44f0d]"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="std-education" className="scroll-mt-24 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-display-tva text-2xl font-bold">
              <GraduationCap className="h-6 w-6 text-[#c44f0d]" /> Education
            </h2>
            {EDUCATION_RECORDS.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-[#1c1917] bg-white p-4 shadow-xs transition hover:border-[#c44f0d]"
              >
                <p className="text-xs font-semibold text-[#c44f0d]">{edu.period}</p>
                <h3 className="mt-0.5 font-display-tva text-base font-bold">{edu.title}</h3>
                <p className="text-sm text-[#44403c]">{edu.institution}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-display-tva text-2xl font-bold">
              <Award className="h-6 w-6 text-[#c44f0d]" /> Certifications
            </h2>
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-[#1c1917] bg-white p-4 shadow-xs transition hover:border-[#c44f0d]"
              >
                <p className="text-xs font-semibold text-[#c44f0d]">
                  {c.date}{c.issuer ? ` • ${c.issuer}` : ''}
                </p>
                <h3 className="mt-0.5 font-display-tva text-base font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-[#44403c]">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="std-contact"
          className="scroll-mt-24 rounded-2xl border border-[#1c1917] bg-white p-8 text-center shadow-xs"
        >
          <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Get in Touch</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${VARIANT_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-[#1c1917] bg-[#c44f0d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a64209]"
            >
              <Mail className="h-4 w-4" /> {VARIANT_PROFILE.email}
            </a>
            <a
              href={`tel:${VARIANT_PROFILE.phoneHref}`}
              className="inline-flex items-center gap-2 rounded-md border border-[#1c1917] bg-white px-5 py-2.5 text-sm font-semibold text-[#1c1917] transition hover:border-[#c44f0d] hover:text-[#c44f0d]"
            >
              <Phone className="h-4 w-4" /> {VARIANT_PROFILE.phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1c1917] bg-white py-6 text-center text-xs text-[#57534e]">
        &copy; {new Date().getFullYear()} Angeeth Pavithran &bull; Valpoi, Goa, India
      </footer>
    </div>
  );
}
