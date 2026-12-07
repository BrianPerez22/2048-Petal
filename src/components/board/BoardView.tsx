'use client';

import { useMemo, type CSSProperties, type ReactNode } from 'react';
import type { Board, Direction } from '../../types';
import { boardToTiles, GRID_SIZE } from '../../game/logic';
import TileView from './TileView';

interface BoardViewProps {
  board: Board;
  /** Casillas a resaltar con un aro suave: [fila, columna]. */
  highlight?: [number, number][];
  /** Flecha que invita a mover en esa dirección (tutorial). */
  hint?: Direction | null;
  className?: string;
  style?: CSSProperties;
  /** Contenido encima del tablero (mensajes, fin de partida…). */
  children?: ReactNode;
}

const ARROW_POS: Record<Direction, { style: CSSProperties; rot: number; nx: string; ny: string }> = {
  UP: { style: { left: '50%', top: '1.2cqw', translate: '-50% 0' }, rot: -90, nx: '0', ny: '-1.6cqw' },
  DOWN: { style: { left: '50%', bottom: '1.2cqw', translate: '-50% 0' }, rot: 90, nx: '0', ny: '1.6cqw' },
  LEFT: { style: { left: '1.2cqw', top: '50%', translate: '0 -50%' }, rot: 180, nx: '-1.6cqw', ny: '0' },
  RIGHT: { style: { right: '1.2cqw', top: '50%', translate: '0 -50%' }, rot: 0, nx: '1.6cqw', ny: '0' },
};

/**
 * Tablero puramente visual (sin cajas): casillas tenues + fichas que se deslizan.
 * El ancho lo da quien lo usa; todo lo demás (separación, letras) escala con cqw.
 * Las casillas y las fichas comparten la MISMA caja (inset: var(--gap)) y la misma variable.
 */
export default function BoardView({ board, highlight, hint, className = '', style, children }: BoardViewProps) {
  const tiles = useMemo(() => boardToTiles(board), [board]);
  const arrow = hint ? ARROW_POS[hint] : null;

  return (
    <div
      className={`relative isolate aspect-square [--gap:2.6cqw] [container-type:inline-size] ${className}`}
      style={style}
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 rounded-[5cqw] bg-white/[0.045] ring-1 ring-white/[0.07] backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <div className="absolute grid grid-cols-4 grid-rows-4" style={{ inset: 'var(--gap)', gap: 'var(--gap)' }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const r = Math.floor(idx / GRID_SIZE);
            const c = idx % GRID_SIZE;
            const lit = highlight?.some(([hr, hc]) => hr === r && hc === c);
            return (
              <div
                key={idx}
                className={`rounded-[16%] transition-all duration-300 ${
                  lit ? 'bg-amber-300/20 ring-2 ring-amber-300/70' : 'bg-white/[0.05]'
                }`}
              />
            );
          })}
        </div>

        <div className="pointer-events-none absolute" style={{ inset: 'var(--gap)' }}>
          {tiles.map((tile) => (
            <TileView key={tile.id} tile={tile} />
          ))}
        </div>

        {arrow && hint && (
          <svg
            key={hint}
            className="pointer-events-none absolute z-30 h-[10cqw] w-[10cqw] animate-nudge text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]"
            style={{ ...arrow.style, '--nx': arrow.nx, '--ny': arrow.ny } as CSSProperties}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <g transform={`rotate(${arrow.rot} 12 12)`}>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </g>
          </svg>
        )}
      </div>

      {children}
    </div>
  );
}
