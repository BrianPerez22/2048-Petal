'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { SoundEvent } from '../../game/reducer';
import type { Board, Tile, TileMilestone } from '../../types';
import { PetalSVG } from '../FlowerIcons';

const MILESTONE_COUNTS: Record<TileMilestone, number> = { 512: 18, 1024: 26, 2048: 36 };
const PALETTE = ['#fbbf24', '#fda4af', '#c4b5fd', '#7dd3fc', '#86efac', '#fde68a'];

interface Burst {
  sequence: number;
  tiles: Tile[];
  milestone?: TileMilestone;
}

interface MergePetalsProps {
  board: Board;
  event: SoundEvent | null;
  score: number;
}

export default function MergePetals({ board, event, score }: MergePetalsProps) {
  const lastSequence = useRef(event?.seq);
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (event?.seq === lastSequence.current) return;
    lastSequence.current = event?.seq;
    if (event?.kind !== 'merge') return;

    const tiles = board.flat().filter((tile): tile is Tile => Boolean(tile?.merged));
    if (!tiles.length) return;
    const burst = { sequence: event.seq, tiles, milestone: event.milestone };
    setBursts((current) => [...current.slice(-7), burst]);
  }, [board, event]);

  useEffect(() => {
    if (score === 0) setBursts([]);
  }, [score]);

  return (
    <div className="pointer-events-none absolute inset-[var(--gap)] z-50" aria-hidden="true">
      {bursts.map(({ sequence, tiles, milestone }) => (
        <div
          key={sequence}
          className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-[var(--gap)]"
          onAnimationEnd={() => setBursts((current) => current.filter((burst) => burst.sequence !== sequence))}
        >
          {tiles.map((tile) => {
            const celebratory = milestone === tile.value;
            const count = celebratory ? MILESTONE_COUNTS[milestone] : Math.min(12, Math.log2(tile.value) - 1);
            return (
              <div
                key={tile.id}
                className="relative"
                style={{ gridColumn: tile.col + 1, gridRow: tile.row + 1 }}
              >
                {Array.from({ length: count }, (_, index) => {
                  const phase = (index + 1) * 2.39996;
                  const spread = celebratory ? 30 + (index % 5) * 9 : 7 + (index % 4) * 4;
                  const style = {
                    color: celebratory ? PALETTE[index % PALETTE.length] : '#fde68a',
                    width: `clamp(7px, ${2.6 + (index % 4) * 0.5}cqw, 20px)`,
                    '--petal-drift': `${Math.cos(phase) * spread}cqw`,
                    '--petal-rise': `${-(celebratory ? 9 : 5) - (index % 6) * 2}cqw`,
                    '--petal-drop': `${(celebratory ? 42 : 18) + (index % 7) * 4}cqw`,
                    '--petal-spin': `${(index % 2 ? -1 : 1) * (100 + (index % 5) * 45)}deg`,
                    '--petal-duration': milestone ? '1.35s' : '0.75s',
                  } as CSSProperties;
                  return (
                    <span key={index} className="merge-petal absolute left-1/2 top-1/2" style={style}>
                      <PetalSVG className="w-full" />
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
