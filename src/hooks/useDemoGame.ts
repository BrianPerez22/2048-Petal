'use client';

import { useEffect, useRef, useState } from 'react';
import type { Board } from '../types';
import { chooseBotMove } from '../game/bot';
import { addRandomTile, boardFromNumbers, getHighestTile, isGameOver, moveBoard, WIN_VALUE } from '../game/logic';

const FIRST_BOARD = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 0, 2],
  [0, 0, 0, 0],
];

// Con esta semilla, el bot alcanza 2048 partiendo de las dos fichas iniciales.
const DEMO_SEED = 1;
const DEMO_STEP_MS = 450;
const START_PAUSE_MS = 700;
const OVER_PAUSE_MS = 2400;

export interface DemoState {
  board: Board;
  score: number;
  highest: number;
  won: boolean;
  round: number;
  moveInterval: number;
}

const startDemo = (round = 0, moveInterval = DEMO_STEP_MS): DemoState => ({
  board: boardFromNumbers(FIRST_BOARD),
  score: 0,
  highest: 2,
  won: false,
  round,
  moveInterval,
});

export function useDemoGame(active: boolean, speed: number): DemoState {
  const seed = useRef(DEMO_SEED);
  const hasMoved = useRef(false);
  const [state, setState] = useState<DemoState>(() => startDemo());
  const live = useRef(state);

  useEffect(() => {
    if (!active) return;
    const moveInterval = DEMO_STEP_MS / speed;
    let timer: ReturnType<typeof setTimeout>;

    const random = () => {
      seed.current = (Math.imul(seed.current, 1664525) + 1013904223) >>> 0;
      return seed.current / 4294967296;
    };

    const publish = (next: DemoState) => {
      live.current = next;
      setState(next);
    };

    const restart = () => {
      seed.current = DEMO_SEED;
      hasMoved.current = false;
      publish(startDemo(live.current.round + 1, moveInterval));
      timer = setTimeout(tick, START_PAUSE_MS);
    };

    const tick = () => {
      const prev = live.current;
      const direction = chooseBotMove(prev.board);
      if (!direction) {
        timer = setTimeout(restart, OVER_PAUSE_MS);
        return;
      }

      const result = moveBoard(prev.board, direction);
      const board = addRandomTile(result.board, random);
      const highest = getHighestTile(board);
      hasMoved.current = true;
      publish({
        ...prev,
        board,
        score: prev.score + result.scoreGained,
        highest,
        won: highest >= WIN_VALUE,
        moveInterval,
      });
      schedule(moveInterval);
    };

    const schedule = (delay: number) => {
      if (isGameOver(live.current.board)) timer = setTimeout(restart, OVER_PAUSE_MS);
      else timer = setTimeout(tick, delay);
    };

    // Respeta la duración de la jugada que ya estaba en pantalla al cambiar de velocidad.
    schedule(hasMoved.current ? Math.max(moveInterval, live.current.moveInterval) : START_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [active, speed]);

  return state;
}
