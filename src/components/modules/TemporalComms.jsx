import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, Copy, CheckCircle2, MapPin } from 'lucide-react';
import { VARIANT_PROFILE } from '../../data/portfolioData';

export default function TemporalComms({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    onNotify?.('COMMS RELAY', `${label} copied to clipboard.`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${VARIANT_PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    onNotify?.('TRANSMISSION PREPARED', 'Your email client has been opened with your message.');
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
          06 // CONTACT
        </p>
        <h2 className="font-display-tva text-2xl font-bold sm:text-3xl">Contact</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-3 lg:col-span-5">
          <div className="tva-panel p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] text-[var(--tva-amber)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">EMAIL</p>
                  <a
                    href={`mailto:${VARIANT_PROFILE.email}`}
                    className="text-sm font-semibold hover:text-[var(--tva-amber)]"
                  >
                    {VARIANT_PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(VARIANT_PROFILE.email, 'Email address')}
                className="border border-[var(--tva-border)] p-1.5 text-[var(--tva-muted)] hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
                aria-label="Copy email"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="tva-panel p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] text-[var(--tva-amber)]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">PHONE</p>
                <a
                  href={`tel:${VARIANT_PROFILE.phoneHref}`}
                  className="text-sm font-semibold hover:text-[var(--tva-amber)]"
                >
                  {VARIANT_PROFILE.phone}
                </a>
              </div>
            </div>
          </div>

          <a
            href={VARIANT_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="tva-panel flex items-center gap-3 p-4 transition hover:border-[var(--tva-amber)]"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] text-[var(--tva-amber)]">
              <Github className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">GITHUB</p>
              <p className="text-sm font-semibold">github.com/Angeeth</p>
            </div>
          </a>

          <a
            href={VARIANT_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="tva-panel flex items-center gap-3 p-4 transition hover:border-[var(--tva-amber)]"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] text-[var(--tva-amber)]">
              <Linkedin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">LINKEDIN</p>
              <p className="truncate text-sm font-semibold">angeeth-pavithran-2181b9365</p>
            </div>
          </a>

          <div className="tva-panel flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] text-[var(--tva-green)]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">BASE LOCATION</p>
              <p className="text-sm font-semibold">{VARIANT_PROFILE.location}</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="tva-panel space-y-4 p-5 lg:col-span-7">
          <div className="border-b border-[var(--tva-border)] pb-3">
            <p className="font-mono-tva text-xs font-bold tracking-wider text-[var(--tva-amber)]">
              SEND A MESSAGE
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block font-mono-tva text-[10px] tracking-wider text-[var(--tva-muted)]">
                YOUR NAME *
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-2 text-sm text-[var(--tva-text)] outline-none focus:border-[var(--tva-amber)]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block font-mono-tva text-[10px] tracking-wider text-[var(--tva-muted)]">
                YOUR EMAIL *
              </span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-2 text-sm text-[var(--tva-text)] outline-none focus:border-[var(--tva-amber)]"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block font-mono-tva text-[10px] tracking-wider text-[var(--tva-muted)]">
              SUBJECT
            </span>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Internship / Collaboration Opportunity"
              className="w-full border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-2 text-sm text-[var(--tva-text)] outline-none focus:border-[var(--tva-amber)]"
            />
          </label>

          <label className="block">
            <span className="mb-1 block font-mono-tva text-[10px] tracking-wider text-[var(--tva-muted)]">
              MESSAGE *
            </span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message here..."
              className="w-full resize-y border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-3 py-2 text-sm text-[var(--tva-text)] outline-none focus:border-[var(--tva-amber)]"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-5 py-2.5 font-mono-tva text-xs font-bold tracking-wider text-[#140e09] transition hover:bg-[var(--tva-amber)]"
            >
              <Send className="h-3.5 w-3.5" />
              SEND MESSAGE
            </button>

            {sent && (
              <span className="flex items-center gap-1.5 font-mono-tva text-xs text-[var(--tva-green)]">
                <CheckCircle2 className="h-4 w-4" />
                Draft opened in email client
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
