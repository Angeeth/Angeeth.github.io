import React, { useEffect, useRef, useState } from 'react';
import {
  VARIANT_PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  EDUCATION_RECORDS,
  CERTIFICATIONS,
} from '../data/portfolioData';

const WELCOME_LINES = [
  { type: 'accent', text: 'TVA TEMPORAL COMMAND LINE // EARTH-2508' },
  { type: 'muted', text: 'Type "help" to list available commands.' },
];

export default function TvaTerminal({
  onSelectModule,
  onOpenProject,
  onSwitchStandard,
  compact = false,
}) {
  const [history, setHistory] = useState(WELCOME_LINES);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const append = (lines) => setHistory((prev) => [...prev, ...lines]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ').toLowerCase();

    const echo = { type: 'cmd', text: `tva@earth-2508:~$ ${trimmed}` };

    switch (cmd) {
      case 'help':
        append([
          echo,
          { type: 'accent', text: 'AVAILABLE COMMANDS:' },
          { type: 'text', text: '  about       - Display profile summary' },
          { type: 'text', text: `  projects    - List all ${String(PROJECTS.length).padStart(2, '0')} projects` },
          { type: 'text', text: '  open <id>   - Show project details (e.g. open br-01)' },
          { type: 'text', text: '  skills      - Display technical skills' },
          { type: 'text', text: '  education   - Display academic timeline' },
          { type: 'text', text: '  certs       - Display certifications & workshops' },
          { type: 'text', text: '  resume      - Show resume PDF link' },
          { type: 'text', text: '  contact     - Show contact channels' },
          { type: 'text', text: '  status      - Print terminal status' },
          { type: 'text', text: '  clear       - Clear terminal output' },
        ]);
        break;
      case 'about':
      case 'whoami':
        append([
          echo,
          { type: 'accent', text: `${VARIANT_PROFILE.fullName} [${VARIANT_PROFILE.variantCode}]` },
          { type: 'text', text: `${VARIANT_PROFILE.roleLine} — ${VARIANT_PROFILE.location}` },
          { type: 'muted', text: VARIANT_PROFILE.summary },
        ]);
        break;
      case 'projects':
        append([
          echo,
          { type: 'accent', text: `ACTIVE PROJECT BRANCHES (${String(PROJECTS.length).padStart(2, '0')}):` },
          ...PROJECTS.map((p) => ({
            type: 'text',
            text: `  [${p.branchId}] (${p.year}) ${p.name}${p.technologies.length ? ` — ${p.technologies.join(', ')}` : ''}`,
          })),
          { type: 'muted', text: 'Tip: run "open br-01" to view project details here.' },
        ]);
        break;
      case 'open': {
        const target = PROJECTS.find(
          (p) =>
            p.branchId.toLowerCase() === arg ||
            p.id.toLowerCase().includes(arg) ||
            p.name.toLowerCase().includes(arg)
        );
        if (target && arg) {
          const detailLines = [
            echo,
            { type: 'accent', text: `[${target.branchId}] ${target.name}` },
            { type: 'muted', text: `  Category: ${target.category} | Created: ${target.year}` },
            ...target.features.map((f) => ({ type: 'text', text: `  • ${f}` })),
          ];
          if (target.technologies.length > 0) {
            detailLines.push({ type: 'ok', text: `  Tech: ${target.technologies.join(', ')}` });
          }
          detailLines.push({ type: 'text', text: `  GitHub: ${target.github}` });
          if (target.liveDemo) {
            detailLines.push({ type: 'text', text: `  Live Demo: ${target.liveDemo}` });
          }
          append(detailLines);
        } else {
          append([echo, { type: 'error', text: `Branch "${arg || '(empty)'}" not found. Try: open br-01` }]);
        }
        break;
      }
      case 'skills':
        append([
          echo,
          { type: 'accent', text: 'TECHNICAL SKILLS:' },
          ...SKILL_CATEGORIES.map((c) => ({
            type: 'text',
            text: `  ${c.title}: ${c.items.map((i) => i.name).join(', ')}`,
          })),
        ]);
        break;
      case 'education':
        append([
          echo,
          { type: 'accent', text: 'ACADEMIC RECORDS:' },
          ...EDUCATION_RECORDS.map((e) => ({
            type: 'text',
            text: `  [${e.period}] ${e.title} — ${e.institution}`,
          })),
        ]);
        break;
      case 'certs':
        append([
          echo,
          { type: 'accent', text: 'CERTIFICATIONS & WORKSHOPS:' },
          ...CERTIFICATIONS.map((c) => ({
            type: 'text',
            text: `  [${c.date}] ${c.title}${c.issuer ? ` — ${c.issuer}` : ''}`,
          })),
        ]);
        break;
      case 'resume':
        append([
          echo,
          { type: 'accent', text: 'RESUME PDF:' },
          { type: 'ok', text: `  ${window.location.origin}${VARIANT_PROFILE.resumeUrl}` },
          { type: 'muted', text: '  (Use the Resume tab or top bar button to preview/download.)' },
        ]);
        break;
      case 'contact':
        append([
          echo,
          { type: 'accent', text: 'CONTACT CHANNELS:' },
          { type: 'text', text: `  Email:    ${VARIANT_PROFILE.email}` },
          { type: 'text', text: `  Phone:    ${VARIANT_PROFILE.phone}` },
          { type: 'text', text: `  GitHub:   ${VARIANT_PROFILE.github}` },
          { type: 'text', text: `  LinkedIn: ${VARIANT_PROFILE.linkedin}` },
        ]);
        break;
      case 'status':
        append([
          echo,
          { type: 'ok', text: 'TEMPORAL STABILITY: STABLE' },
          { type: 'text', text: `ACTIVE TIMELINES:   ${String(PROJECTS.length).padStart(2, '0')}` },
          { type: 'text', text: 'DATABASE:           CONNECTED' },
        ]);
        break;
      case 'standard':
        append([echo, { type: 'ok', text: 'Switching to Conventional Recruiter View...' }]);
        onSwitchStandard?.();
        break;
      case 'date':
        append([echo, { type: 'text', text: new Date().toString() }]);
        break;
      case 'clear':
        setHistory([]);
        break;
      default:
        append([
          echo,
          { type: 'error', text: `Unknown command: "${cmd}". Type "help" for available commands.` },
        ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="flex h-full flex-col">
      {!compact && (
        <div className="mb-4">
          <p className="font-mono-tva text-[11px] tracking-[0.2em] text-[var(--tva-amber)]">
            CLI // TERMINAL
          </p>
          <h2 className="font-display-tva text-2xl font-bold">Terminal</h2>
        </div>
      )}

      <div
        className={`flex flex-col border border-[#5a412a] bg-[#0f0b08] p-4 font-mono-tva text-xs sm:text-[13px] ${
          compact ? 'min-h-[300px] flex-1' : 'min-h-[420px]'
        }`}
      >
        <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          {history.map((line, i) => (
            <pre
              key={i}
              className={`whitespace-pre-wrap break-words ${
                line.type === 'cmd'
                  ? 'pt-1 text-[#f5a623]'
                  : line.type === 'accent'
                  ? 'font-bold text-[#ffd166]'
                  : line.type === 'ok'
                  ? 'text-[#72c47a]'
                  : line.type === 'error'
                  ? 'text-[#ef6a4d]'
                  : line.type === 'muted'
                  ? 'text-[#9e8a6f]'
                  : 'text-[#efe5cc]'
              }`}
            >
              {line.text}
            </pre>
          ))}
          <div ref={endRef} />
        </div>

        {/* Quick command pills */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#3b2c20] pt-3">
          {['help', 'about', 'projects', 'skills', 'certs', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="border border-[#4a3726] bg-[#1a1410] px-2 py-0.5 text-[10px] text-[#b7a48a] transition hover:border-[#f5a623] hover:text-[#f5a623]"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Prompt Input */}
        <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 border-t border-[#3b2c20] pt-3">
          <span className="shrink-0 font-bold text-[#72c47a]">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command..."
            aria-label="TVA Terminal command input"
            autoComplete="off"
            spellCheck="false"
            className="w-full bg-transparent text-[#f3e8cf] outline-none placeholder:text-[#6f5d47]"
          />
        </form>
      </div>
    </div>
  );
}
