import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight } from 'lucide-react';
import { playTone } from '../utils/sound';

const BOOT_LINES = [
  'TIME VARIANCE AUTHORITY',
  'TIMELINE: EARTH-2508',
  'VARIANT: ANGEETH PAVITHRAN',
  'ROLE: SOFTWARE DEVELOPER',
  'STATUS: ONLINE',
];

export default function BootScreen({ onEnterTva, soundEnabled }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timers = BOOT_LINES.map((_, idx) =>
      window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, 160 + idx * 180)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleEnter = () => {
    playTone('boot', soundEnabled);
    onEnterTva();
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#100c09] px-4 py-10 text-[#f3e8cf] tva-grid-bg">
      <div className="tva-scanlines fixed inset-0 z-10" />
      <div className="tva-scan-beam" />

      <div
        className="pointer-events-none fixed left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f5a623 0%, #d9621a 40%, transparent 72%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-20 w-full max-w-xl border-2 border-[#d9621a] bg-[#19130f]/95 shadow-[0_0_60px_-15px_rgba(245,166,35,0.35)]"
      >
        <div className="flex items-center border-b border-[#4a3726] bg-[#241b14] px-4 py-2.5 font-mono-tva text-xs tracking-widest text-[#f5a623]">
          <span className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5" />
            TVA // SYSTEM ACCESS
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="space-y-2 border border-[#4a3726] bg-[#110d0a] p-5 font-mono-tva text-sm sm:text-[15px]">
            {BOOT_LINES.map((line, idx) => {
              const shown = idx < visibleCount;
              return (
                <motion.div
                  key={line}
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0.1, x: shown ? 0 : -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="text-[#826f57]">&gt;</span>
                  <span
                    className={
                      idx === 0
                        ? 'text-base font-bold tracking-[0.16em] text-[#f5a623] tva-amber-glow sm:text-lg'
                        : idx === 4
                        ? 'font-semibold tracking-wider text-[#72c47a]'
                        : idx === 2
                        ? 'font-semibold tracking-wider text-[#efe5cc]'
                        : 'tracking-wider text-[#d9c7a6]'
                    }
                  >
                    {line}
                  </span>
                </motion.div>
              );
            })}
            <div className="pt-1.5">
              <span className="tva-cursor" />
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleEnter}
              className="group inline-flex w-full items-center justify-center gap-2 border-2 border-[#f5a623] bg-[#d9621a] px-5 py-3 font-mono-tva text-xs font-bold tracking-[0.14em] text-[#120d09] shadow-[0_0_24px_rgba(217,98,26,0.4)] transition hover:bg-[#f5a623] sm:text-sm"
            >
              [ ENTER PORTFOLIO ]
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
