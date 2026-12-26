import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  GitBranch,
  ArrowUpRight,
  FolderGit2,
  Cpu,
  FileText,
  TerminalSquare,
  Mail,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS, VARIANT_PROFILE } from '../data/portfolioData';

const BRANCH_ROWS = [66, 294, 112, 248];
const BRANCH_SPACING = 152;
const START_PAD = 128;
const BOX_OFFSET = 54;
const BOX_WIDTH = 216;
const END_PAD = 310;

// Builds a smooth woven wave path across any dynamic SVG width.
function buildWavePath(width, baseY, amp, freq = 220, phase = 0) {
  let d = `M 14 ${baseY}`;
  const step = 80;
  for (let x = step; x <= width - 14; x += step) {
    const prevX = x - step;
    const midX = prevX + step / 2;
    const y1 = baseY + Math.sin((prevX + phase) / freq * Math.PI) * amp;
    const y2 = baseY + Math.sin((x + phase) / freq * Math.PI) * amp;
    d += ` Q ${midX} ${y1}, ${x} ${y2}`;
  }
  return d;
}

export default function TimelineMonitor({ onOpenProject, onSelectModule, onOpenTerminal }) {
  const [hovered, setHovered] = useState(PROJECTS[PROJECTS.length - 1]);
  const scrollRef = useRef(null);

  const svgWidth = Math.max(920, START_PAD + Math.max(0, PROJECTS.length - 1) * BRANCH_SPACING + END_PAD);
  const gridCols = [];
  for (let x = 80; x < svgWidth - 20; x += 100) gridCols.push(x);

  const spineOuter = buildWavePath(svgWidth, 180, 6, 240, 0);
  const spineInner = buildWavePath(svgWidth, 180, 4.5, 210, 120);
  const spineCore = buildWavePath(svgWidth, 180, 2, 260, 40);

  const firstYear = PROJECTS[0]?.year || '2024';
  const lastYear = PROJECTS[PROJECTS.length - 1]?.year || '2026';

  const scrollTimeline = (delta) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="space-y-5">
      {/* Welcome Control Banner */}
      <div className="tva-panel tva-panel-glow relative overflow-hidden p-5 sm:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono-tva text-[10px] tracking-[0.2em] text-[var(--tva-amber)]">
              TIMELINE // {VARIANT_PROFILE.timelineId} &bull; {VARIANT_PROFILE.variantCode}
            </p>
            <h1 className="font-display-tva text-2xl font-bold tracking-tight text-[var(--tva-text)] sm:text-3xl">
              {VARIANT_PROFILE.fullName}
            </h1>
            <p className="mt-0.5 text-sm text-[var(--tva-muted)]">
              {VARIANT_PROFILE.roleLine} &bull; {VARIANT_PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelectModule('projects')}
              className="inline-flex items-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-3.5 py-2 font-mono-tva text-xs font-bold text-[#140e09] transition hover:bg-[var(--tva-amber)]"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              Project Archives
            </button>
            <button
              type="button"
              onClick={() => onSelectModule('resume')}
              className="inline-flex items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3.5 py-2 font-mono-tva text-xs text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume PDF
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3.5 py-2 font-mono-tva text-xs text-[var(--tva-amber)] transition hover:border-[var(--tva-amber)]"
            >
              <TerminalSquare className="h-3.5 w-3.5" />
              Launch CLI
            </button>
          </div>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'PROJECTS', value: String(PROJECTS.length).padStart(2, '0'), color: 'text-[var(--tva-amber)]' },
          { label: 'LANGUAGES', value: '07', color: 'text-[var(--tva-text)]' },
          { label: 'CERTIFICATIONS', value: '03', color: 'text-[var(--tva-green)]' },
          { label: 'EDUCATION', value: 'MCA 2025–27', color: 'text-[var(--tva-orange)]' },
        ].map((stat) => (
          <div key={stat.label} className="tva-panel p-3.5">
            <p className="font-mono-tva text-[10px] tracking-[0.14em] text-[var(--tva-dim)]">
              {stat.label}
            </p>
            <p className={`mt-1 font-mono-tva text-base font-bold tracking-wider sm:text-lg ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Central Timeline Branch Explorer */}
      <div className="grid gap-4 xl:grid-cols-12">
        <div className="tva-panel xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono-tva text-xs font-semibold tracking-wider text-[var(--tva-amber)]">
              <GitBranch className="h-4 w-4" />
              PROJECT TIMELINE
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden font-mono-tva text-[10px] text-[var(--tva-muted)] sm:inline">
                Scroll &amp; click any branch
              </span>
              <button
                type="button"
                onClick={() => scrollTimeline(-280)}
                className="inline-flex h-6 w-6 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel)] text-[var(--tva-amber)] transition hover:border-[var(--tva-amber)]"
                aria-label="Scroll timeline left"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTimeline(280)}
                className="inline-flex h-6 w-6 items-center justify-center border border-[var(--tva-border)] bg-[var(--tva-panel)] text-[var(--tva-amber)] transition hover:border-[var(--tva-amber)]"
                aria-label="Scroll timeline right"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="relative overflow-x-auto bg-[#0f0b08] p-3 sm:p-4"
            style={{ scrollBehavior: 'smooth' }}
          >
            <svg
              viewBox={`0 0 ${svgWidth} 360`}
              style={{ width: `${svgWidth}px`, minWidth: '100%', height: '340px' }}
              className="relative z-10 block"
              role="img"
              aria-label="Scrollable TVA Sacred Timeline chronological project graph"
            >
              {/* Monitor Coordinate Grid */}
              {[32, 76, 128, 180, 232, 284, 328].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="14"
                  y1={y}
                  x2={svgWidth - 14}
                  y2={y}
                  stroke={y === 32 || y === 328 ? 'rgba(217,98,26,0.42)' : 'rgba(245,166,35,0.07)'}
                  strokeWidth={y === 32 || y === 328 ? 1.2 : 1}
                  strokeDasharray={y === 32 || y === 328 ? '5 4' : undefined}
                />
              ))}
              {gridCols.map((x) => (
                <line key={`v-${x}`} x1={x} y1="22" x2={x} y2="338" stroke="rgba(245,166,35,0.06)" strokeWidth="1" />
              ))}

              {/* Upper & Lower Redline Labels */}
              <text x="18" y="23" fill="#d9621a" fontSize="8.5" fontFamily="monospace" letterSpacing="1.6">
                REDLINE // UPPER THRESHOLD
              </text>
              <text x={svgWidth - 18} y="23" textAnchor="end" fill="#826f57" fontSize="8.5" fontFamily="monospace" letterSpacing="1.4">
                {firstYear} &rarr; {lastYear}
              </text>
              <text x="18" y="346" fill="#d9621a" fontSize="8.5" fontFamily="monospace" letterSpacing="1.6">
                REDLINE // LOWER THRESHOLD
              </text>
              <text x={svgWidth - 18} y="346" textAnchor="end" fill="#72c47a" fontSize="8.5" fontFamily="monospace" letterSpacing="1.3">
                &#9679; SACRED TIMELINE ACTIVE
              </text>

              {/* Dynamic Subtle Background Micro-Branches */}
              {PROJECTS.map((_, idx) => {
                const mx = START_PAD + idx * BRANCH_SPACING - 38;
                const dir = idx % 2 === 0 ? -1 : 1;
                return (
                  <path
                    key={`micro-${idx}`}
                    d={`M ${mx} 180 C ${mx + 30} 180, ${mx + 42} ${180 + dir * 32}, ${mx + 98} ${180 + dir * 36}`}
                    fill="none"
                    stroke="#d9621a"
                    strokeWidth="1"
                    opacity="0.22"
                  />
                );
              })}

              {/* Woven Glowing Sacred Timeline Spine */}
              <path d={spineOuter} fill="none" stroke="rgba(245,166,35,0.2)" strokeWidth="18" strokeLinecap="round" />
              <motion.path
                d={spineOuter}
                fill="none"
                stroke="#f5a623"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: 'easeOut' }}
              />
              <motion.path
                d={spineInner}
                fill="none"
                stroke="#ffd166"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.85"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.1, ease: 'easeOut' }}
              />
              <path d={spineCore} fill="none" stroke="#fff4d6" strokeWidth="1" opacity="0.7" />

              {/* Subtle animated vertical monitor sweep */}
              <motion.line
                y1="32"
                y2="328"
                stroke="rgba(245,166,35,0.26)"
                strokeWidth="2"
                initial={{ x1: 24, x2: 24 }}
                animate={{ x1: svgWidth - 24, x2: svgWidth - 24 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />

              {/* Dynamic Chronological Project Branches (supports unlimited projects) */}
              {PROJECTS.map((proj, idx) => {
                const sx = START_PAD + idx * BRANCH_SPACING;
                const cy = BRANCH_ROWS[idx % BRANCH_ROWS.length];
                const bx = sx + BOX_OFFSET;
                const isAbove = cy < 180;
                const dateY = isAbove ? 199 : 162;
                const isSelected = hovered?.id === proj.id;
                const cp1x = sx + 26;
                const cp2x = bx - 22;
                const waveEndY = cy + (isAbove ? -8 : 8);
                const endX = svgWidth - 14;
                const branchPath = `M ${sx} 180 C ${cp1x} 180, ${cp2x} ${cy}, ${bx} ${cy} L ${bx + BOX_WIDTH} ${cy} Q ${bx + BOX_WIDTH + 18} ${cy}, ${endX} ${waveEndY}`;

                return (
                  <g
                    key={proj.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHovered(proj)}
                    onClick={() => onOpenProject(proj)}
                  >
                    {isSelected && (
                      <path
                        d={branchPath}
                        fill="none"
                        stroke={proj.accent}
                        strokeWidth="8"
                        opacity="0.22"
                        strokeLinecap="round"
                      />
                    )}

                    <motion.path
                      d={branchPath}
                      fill="none"
                      stroke={isSelected ? '#ffd166' : proj.accent}
                      strokeWidth={isSelected ? 2.8 : 1.7}
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: isSelected ? 1 : 0.78 }}
                      transition={{ duration: 0.65, delay: Math.min(0.45, 0.07 * idx) }}
                    />

                    <circle
                      cx={sx}
                      cy={180}
                      r={isSelected ? 6 : 4.2}
                      fill={isSelected ? '#ffd166' : '#120e0b'}
                      stroke={isSelected ? '#d9621a' : '#f5a623'}
                      strokeWidth="2.2"
                    />
                    <text
                      x={sx}
                      y={dateY}
                      textAnchor="middle"
                      fill={isSelected ? '#ffd166' : '#a89275'}
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight={isSelected ? '700' : '400'}
                    >
                      {proj.year}
                    </text>

                    <rect
                      x={bx}
                      y={cy - 14}
                      width={BOX_WIDTH}
                      height="28"
                      rx="2"
                      fill={isSelected ? '#2a1d13' : '#16110d'}
                      stroke={isSelected ? '#ffd166' : proj.accent}
                      strokeWidth={isSelected ? 1.8 : 1.1}
                    />
                    <circle cx={bx + 12} cy={cy} r="3.2" fill={isSelected ? '#ffd166' : proj.accent} />
                    <text
                      x={bx + 21}
                      y={cy + 3.5}
                      fill={isSelected ? '#ffd166' : '#f3e8cf'}
                      fontSize="9.8"
                      fontFamily="monospace"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {proj.branchId}: {proj.shortName}
                    </text>
                  </g>
                );
              })}

              <text x="18" y="160" fill="#ffd166" fontSize="9" fontFamily="monospace" letterSpacing="1.6" fontWeight="700">
                EARTH-2508
              </text>
            </svg>
          </div>
        </div>

        {/* Selected Branch Inspector Panel */}
        <div className="tva-panel flex flex-col xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-4 py-2.5">
            <span className="flex items-center gap-2 font-mono-tva text-xs font-semibold text-[var(--tva-amber)]">
              <Activity className="h-3.5 w-3.5" />
              BRANCH INSPECTOR
            </span>
            <span className="font-mono-tva text-[10px] text-[var(--tva-green)]">
              {hovered.branchId} &bull; {hovered.year}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <span className="inline-block self-start border border-[var(--tva-amber)] bg-[var(--tva-amber-soft)] px-2 py-0.5 font-mono-tva text-[10px] font-semibold text-[var(--tva-amber)]">
              {hovered.category}
            </span>
            <h2 className="mt-3 font-display-tva text-lg font-bold text-[var(--tva-text)]">
              {hovered.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--tva-muted)]">
              {hovered.tagline}
            </p>

            {hovered.technologies.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {hovered.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--tva-border)] bg-[var(--tva-bg-deep)] px-2 py-0.5 font-mono-tva text-[10px] text-[var(--tva-text)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <button
                type="button"
                onClick={() => onOpenProject(hovered)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[var(--tva-amber)] bg-[var(--tva-orange)] px-3 py-2 font-mono-tva text-xs font-bold text-[#140e09] transition hover:bg-[var(--tva-amber)]"
              >
                Open Dossier
              </button>
              <a
                href={hovered.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 border border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3 py-2 font-mono-tva text-xs text-[var(--tva-text)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Module Shortcuts */}
      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onSelectModule('skills')}
          className="tva-panel flex items-center gap-3 p-4 text-left transition hover:border-[var(--tva-amber)]"
        >
          <Cpu className="h-5 w-5 text-[var(--tva-amber)]" />
          <div>
            <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">03</p>
            <p className="font-display-tva text-sm font-semibold">Skills</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectModule('missions')}
          className="tva-panel flex items-center gap-3 p-4 text-left transition hover:border-[var(--tva-amber)]"
        >
          <GitBranch className="h-5 w-5 text-[var(--tva-green)]" />
          <div>
            <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">04</p>
            <p className="font-display-tva text-sm font-semibold">Education &amp; Certs</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectModule('contact')}
          className="tva-panel flex items-center gap-3 p-4 text-left transition hover:border-[var(--tva-amber)]"
        >
          <Mail className="h-5 w-5 text-[var(--tva-orange)]" />
          <div>
            <p className="font-mono-tva text-[10px] text-[var(--tva-dim)]">06</p>
            <p className="font-display-tva text-sm font-semibold">Contact</p>
          </div>
        </button>
      </div>
    </div>
  );
}
