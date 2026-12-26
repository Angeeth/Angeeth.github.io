import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, X } from 'lucide-react';

export default function NotificationStack({ notifications = [], onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed right-3 top-16 z-50 flex w-[calc(100%-1.5rem)] max-w-xs flex-col gap-2 sm:right-4"
      aria-live="polite"
    >
      <AnimatePresence>
        {notifications.map((note) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex items-start gap-2.5 border border-[var(--tva-amber)] bg-[var(--tva-panel)]/95 px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <Bell className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tva-amber)]" />
            <div className="min-w-0 flex-1">
              <p className="font-mono-tva text-[10px] font-bold tracking-widest text-[var(--tva-amber)]">
                {note.code || 'TVA ALERT'}
              </p>
              <p className="mt-0.5 text-xs text-[var(--tva-text)]">{note.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(note.id)}
              className="text-[var(--tva-dim)] hover:text-[var(--tva-amber)]"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
