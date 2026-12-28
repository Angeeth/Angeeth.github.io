import React, { useEffect } from 'react';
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
import StarfieldBackground from './StarfieldBackground';

const STANDARD_FEATURED_IDS = [
  'cloud-ide',
  'ecommerce-system',
  'movie-recommender',
  'rfid-attendance',
];

export default function StandardView({ onSwitchTva }) {
  useEffect(() => {
    document.documentElement.classList.add('std-scrollbar');
    return () => document.documentElement.classList.remove('std-scrollbar');
  }, []);

  const featuredProjects = STANDARD_FEATURED_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter(Boolean);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#000000] text-[#f3f4f6]">
      {/* Deep Space Starfield Drift */}
      <StarfieldBackground />

      {/* Clean Sticky Nav */}
      <header className="sticky top-0 z-40 border-b border-[#222222] bg-[#000000]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#std-top" className="font-display-tva text-lg font-bold tracking-tight text-[#f8fafc] transition duration-200 hover:text-[#38bdf8]">
            Angeeth Pavithran
          </a>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-5 text-sm font-medium text-[#cbd5e1] md:flex">
              {[
                { href: '#std-projects', label: 'Projects' },
                { href: '#std-skills', label: 'Skills' },
                { href: '#std-education', label: 'Education' },
                { href: '#std-contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative py-1 transition duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#38bdf8] after:transition-all after:duration-200 hover:text-[#7dd3fc] hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSwitchTva}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#38bdf8]/50 bg-[#08121a] px-3 py-1.5 font-mono-tva text-xs font-semibold text-[#7dd3fc] transition duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0d1f2d] hover:shadow-[0_0_18px_rgba(56,189,248,0.28)] active:scale-[0.97]"
              >
                <Terminal className="h-3.5 w-3.5" />
                TVA Mode
              </button>
              <a
                href={VARIANT_PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0ea5e9] px-3 py-1.5 text-xs font-semibold text-[#000000] transition duration-200 hover:-translate-y-0.5 hover:bg-[#38bdf8] hover:shadow-[0_0_18px_rgba(56,189,248,0.35)] active:scale-[0.97]"
              >
                <FileDown className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="std-top" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 space-y-20 px-4 py-12 sm:px-6 sm:py-16">
        {/* Hero */}
        <section className="grid items-center gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-8">
            <span className="inline-block rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-3 py-1 text-xs font-semibold text-[#7dd3fc]">
              MCA Student &bull; Goa University
            </span>
            <h1 className="font-display-tva text-4xl font-bold tracking-tight text-[#f8fafc] sm:text-5xl">
              {VARIANT_PROFILE.fullName}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              {VARIANT_PROFILE.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#std-projects"
                className="rounded-md bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#000000] transition duration-200 hover:-translate-y-0.5 hover:bg-[#7dd3fc] hover:shadow-[0_0_24px_rgba(56,189,248,0.4)] active:scale-[0.97]"
              >
                View Projects
              </a>
              <a
                href={VARIANT_PROFILE.resumeUrl}
                download="Angeeth_Pavithran_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[#2a2a2a] bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-[#f3f4f6] transition duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0d1117] hover:text-[#7dd3fc] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] active:scale-[0.97]"
              >
                <FileDown className="h-4 w-4" /> Download Resume
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#cbd5e1]">
              <a href={VARIANT_PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition duration-200 hover:-translate-y-0.5 hover:text-[#7dd3fc]">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href={VARIANT_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition duration-200 hover:-translate-y-0.5 hover:text-[#7dd3fc]">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={`mailto:${VARIANT_PROFILE.email}`} className="inline-flex items-center gap-1.5 transition duration-200 hover:-translate-y-0.5 hover:text-[#7dd3fc]">
                <Mail className="h-4 w-4" /> {VARIANT_PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#38bdf8]" /> {VARIANT_PROFILE.location}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#2a2a2a] bg-[#0a0a0a] shadow-xl">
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
          <h2 className="font-display-tva text-2xl font-bold text-[#f8fafc] sm:text-3xl">Projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col rounded-xl border border-[#262626] bg-[#0a0a0a] p-5 transition duration-250 hover:-translate-y-1 hover:border-[#38bdf8]/80 hover:bg-[#0d1117] hover:shadow-[0_12px_32px_-12px_rgba(56,189,248,0.28)]"
              >
                <span className="text-xs font-semibold text-[#7dd3fc]">{proj.category}</span>
                <h3 className="mt-1 font-display-tva text-lg font-bold text-[#f8fafc] transition duration-200 group-hover:text-[#7dd3fc]">
                  {proj.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#cbd5e1]">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#2a2a2a] bg-[#000000] px-2 py-0.5 text-xs font-medium text-[#e2e8f0] transition duration-150 hover:border-[#38bdf8]/70 hover:text-[#7dd3fc]"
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
                    className="inline-flex w-full items-center gap-1 border-t border-[#222222] pt-3 text-sm font-semibold text-[#38bdf8] transition duration-200 hover:text-[#bae6fd]"
                  >
                    View GitHub Repository <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="std-skills" className="scroll-mt-24 space-y-6">
          <h2 className="font-display-tva text-2xl font-bold text-[#f8fafc] sm:text-3xl">Technical Skills</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-5 transition duration-250 hover:-translate-y-1 hover:border-[#38bdf8]/80 hover:bg-[#0d1117] hover:shadow-[0_12px_30px_-14px_rgba(56,189,248,0.24)]"
              >
                <h3 className="font-display-tva text-base font-bold text-[#f8fafc]">{cat.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item.name}
                      className="rounded-md border border-[#2a2a2a] bg-[#000000] px-2.5 py-1 text-xs font-medium text-[#e2e8f0] transition duration-150 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc]"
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
            <h2 className="flex items-center gap-2 font-display-tva text-2xl font-bold text-[#f8fafc]">
              <GraduationCap className="h-6 w-6 text-[#38bdf8]" /> Education
            </h2>
            {EDUCATION_RECORDS.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8]/80 hover:bg-[#0d1117] hover:shadow-[0_10px_26px_-14px_rgba(56,189,248,0.24)]"
              >
                <p className="text-xs font-semibold text-[#7dd3fc]">{edu.period}</p>
                <h3 className="mt-0.5 font-display-tva text-base font-bold text-[#f8fafc]">{edu.title}</h3>
                <p className="text-sm text-[#cbd5e1]">{edu.institution}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-display-tva text-2xl font-bold text-[#f8fafc]">
              <Award className="h-6 w-6 text-[#38bdf8]" /> Certifications
            </h2>
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8]/80 hover:bg-[#0d1117] hover:shadow-[0_10px_26px_-14px_rgba(56,189,248,0.24)]"
              >
                <p className="text-xs font-semibold text-[#7dd3fc]">
                  {c.date}{c.issuer ? ` • ${c.issuer}` : ''}
                </p>
                <h3 className="mt-0.5 font-display-tva text-base font-bold text-[#f8fafc]">{c.title}</h3>
                <p className="mt-1 text-sm text-[#cbd5e1]">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="std-contact"
          className="scroll-mt-24 rounded-2xl border border-[#262626] bg-[#0a0a0a] p-8 text-center transition duration-300 hover:border-[#38bdf8]/50 hover:shadow-[0_0_40px_-16px_rgba(56,189,248,0.25)]"
        >
          <h2 className="font-display-tva text-2xl font-bold text-[#f8fafc] sm:text-3xl">Get in Touch</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${VARIANT_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#000000] transition duration-200 hover:-translate-y-0.5 hover:bg-[#7dd3fc] hover:shadow-[0_0_24px_rgba(56,189,248,0.4)] active:scale-[0.97]"
            >
              <Mail className="h-4 w-4" /> {VARIANT_PROFILE.email}
            </a>
            <a
              href={`tel:${VARIANT_PROFILE.phoneHref}`}
              className="inline-flex items-center gap-2 rounded-md border border-[#2a2a2a] bg-[#000000] px-5 py-2.5 text-sm font-semibold text-[#f3f4f6] transition duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0d1117] hover:text-[#7dd3fc] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] active:scale-[0.97]"
            >
              <Phone className="h-4 w-4" /> {VARIANT_PROFILE.phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#222222] bg-[#000000]/85 py-6 text-center text-xs text-[#94a3b8] backdrop-blur-sm">
        &copy; {new Date().getFullYear()} Angeeth Pavithran &bull; Valpoi, Goa, India
      </footer>
    </div>
  );
}
