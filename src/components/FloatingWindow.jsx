import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Square, Minimize2, X, GripHorizontal } from 'lucide-react';

export default function FloatingWindow({
  id,
  title,
  code = 'WIN',
  zIndex = 50,
  minimized = false,
  maximized = false,
  defaultPos = { x: 80, y: 76 },
  widthClass = 'max-w-3xl',
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  children,
}) {
  const [pos, setPos] = useState(defaultPos);
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current || maximized) return;
      const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
      const nextX = Math.max(8, Math.min(window.innerWidth - 180, clientX - offset.current.x));
      const nextY = Math.max(56, Math.min(window.innerHeight - 100, clientY - offset.current.y));
      setPos({ x: nextX, y: nextY });
    };

    const onUp = () => {
      dragging.current = false;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [maximized]);

  if (minimized) return null;

  const startDrag = (e) => {
    if (maximized || window.innerWidth < 768) return;
    if (e.target.closest('button')) return;
    onFocus?.(id);
    dragging.current = true;
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ duration: 0.2 }}
      onMouseDown={() => onFocus?.(id)}
      style={
        maximized
          ? { zIndex, top: 56, left: 0, right: 0, bottom: 40 }
          : { zIndex, top: pos.y, left: pos.x }
      }
      className={`fixed flex flex-col border-2 border-[var(--tva-amber)] bg-[var(--tva-panel)] shadow-[0_24px_70px_rgba(0,0,0,0.72)] ${
        maximized
          ? 'w-auto'
          : `w-[calc(100vw-1rem)] max-h-[82vh] md:w-[740px] ${widthClass} max-md:!left-2 max-md:!top-16`
      }`}
      role="dialog"
      aria-label={title}
    >
      {/* Draggable Title Bar */}
      <div
        onPointerDown={startDrag}
        className={`flex select-none items-center justify-between gap-2 border-b border-[var(--tva-border)] bg-[var(--tva-panel-elev)] px-3 py-2 ${
          maximized ? '' : 'md:cursor-grab md:active:cursor-grabbing'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2 font-mono-tva text-xs">
          <GripHorizontal className="hidden h-3.5 w-3.5 shrink-0 text-[var(--tva-dim)] md:inline" />
          <span className="shrink-0 border border-[var(--tva-amber)] bg-[var(--tva-orange-soft)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--tva-amber)]">
            {code}
          </span>
          <span className="truncate font-semibold tracking-wider text-[var(--tva-text)]">
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onMinimize?.(id)}
            className="inline-flex h-6 w-6 items-center justify-center border border-[var(--tva-border)] text-[var(--tva-muted)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)]"
            aria-label="Minimize window"
            title="Minimize"
          >
            <Minus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onToggleMaximize?.(id)}
            className="hidden h-6 w-6 items-center justify-center border border-[var(--tva-border)] text-[var(--tva-muted)] transition hover:border-[var(--tva-amber)] hover:text-[var(--tva-amber)] md:inline-flex"
            aria-label={maximized ? 'Restore window' : 'Maximize window'}
            title={maximized ? 'Restore' : 'Maximize'}
          >
            {maximized ? <Minimize2 className="h-3 w-3" /> : <Square className="h-2.5 w-2.5" />}
          </button>
          <button
            type="button"
            onClick={() => onClose?.(id)}
            className="inline-flex h-6 w-6 items-center justify-center border border-[var(--tva-border)] text-[var(--tva-muted)] transition hover:border-[#d9621a] hover:bg-[#d9621a] hover:text-[#120d09]"
            aria-label="Close window"
            title="Close"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">{children}</div>
    </motion.div>
  );
}
