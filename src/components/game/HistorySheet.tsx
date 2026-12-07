'use client';

import { useEffect } from 'react';
import { Trophy, X } from 'lucide-react';
import type { GameRecord } from '../../types';
import IconButton from '../ui/IconButton';

interface HistorySheetProps {
  open: boolean;
  records: GameRecord[];
  bestScore: number;
  onClose: () => void;
}

/** Historial como panel que se desliza: en vertical sube desde abajo, en horizontal entra por la derecha. */
export default function HistorySheet({ open, records, bestScore, onClose }: HistorySheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Cerrar historial"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-night/70 backdrop-blur-sm"
      />

      <section
        role="dialog"
        aria-label="Historial de partidas"
        className={`absolute flex flex-col bg-night/85 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_0_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-transform duration-300 ease-out
          inset-x-0 bottom-0 max-h-[72dvh] rounded-t-[2rem]
          landscape:inset-y-0 landscape:left-auto landscape:right-0 landscape:max-h-none landscape:w-[min(24rem,45vw)] landscape:rounded-none landscape:rounded-l-[2rem]
          ${open ? 'translate-x-0 translate-y-0' : 'translate-y-full landscape:translate-x-full landscape:translate-y-0'}`}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-amber-200">Historial</h2>
          <IconButton label="Cerrar" onClick={onClose} tabIndex={open ? 0 : -1}>
            <X className="h-5 w-5" />
          </IconButton>
        </div>

        <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
          <Trophy className="h-4 w-4 text-amber-400" />
          Récord personal <span className="font-bold text-amber-300">{bestScore}</span>
        </p>

        <ul className="scroll-thin mt-4 flex-1 overflow-y-auto">
          {records.length === 0 ? (
            <li className="py-8 text-center text-sm text-slate-500">Aún no hay partidas terminadas.</li>
          ) : (
            records.map((rec) => (
              <li key={rec.id} className="flex items-baseline justify-between border-t border-white/10 py-3">
                <span className="flex flex-col">
                  <span className="text-xl font-bold tabular-nums text-amber-200">{rec.score}</span>
                  <span className="text-xs text-slate-500">{rec.date}</span>
                </span>
                <span className="font-display text-lg font-bold text-amber-400/90">{rec.highestTile}</span>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
