import type { Board, Direction } from '../types';
import { boardToNumbers, DIRECTIONS, moveBoard } from './logic';

/**
 * Bot sencillo para la demo de la landing. Elige la dirección con mejor puntuación según:
 *  - fichas grandes siguiendo un camino en serpiente hacia la esquina inferior izquierda,
 *  - casillas libres,
 *  - fichas vecinas parecidas (suavidad).
 * Mira un movimiento hacia adelante con las 2 fichas nuevas más probables en la peor casilla.
 */
// Orden del camino en serpiente: empieza abajo a la izquierda y sube en zigzag.
const RANK = [
  [15, 14, 13, 12],
  [8, 9, 10, 11],
  [7, 6, 5, 4],
  [0, 1, 2, 3],
];
const WEIGHTS = RANK.map((row) => row.map((rank) => Math.pow(0.55, rank)));

const evaluate = (cells: number[][]): number => {
  let positional = 0;
  let empty = 0;
  let smooth = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = cells[r][c];
      if (!v) {
        empty++;
        continue;
      }
      positional += v * WEIGHTS[r][c];
      if (c < 3 && cells[r][c + 1]) smooth -= Math.abs(Math.log2(v) - Math.log2(cells[r][c + 1]));
      if (r < 3 && cells[r + 1][c]) smooth -= Math.abs(Math.log2(v) - Math.log2(cells[r + 1][c]));
    }
  }
  return positional * 2 + empty * 40 + smooth * 6;
};

export function chooseBotMove(board: Board): Direction | null {
  let best: Direction | null = null;
  let bestScore = -Infinity;

  for (const dir of DIRECTIONS) {
    const res = moveBoard(board, dir);
    if (!res.moved) continue;
    const cells = boardToNumbers(res.board);
    let score = evaluate(cells) + res.scoreGained * 0.5;

    // Subir (UP) solo cuando no queda más remedio.
    if (dir === 'UP') score -= 400;

    // Peor caso con una ficha "2" nueva: mira si aún queda algún movimiento bueno.
    let worst = Infinity;
    let tried = 0;
    for (let r = 3; r >= 0 && tried < 4; r--) {
      for (let c = 0; c < 4 && tried < 4; c++) {
        if (cells[r][c]) continue;
        tried++;
        cells[r][c] = 2;
        let inner = -Infinity;
        for (const d2 of DIRECTIONS) {
          const next = moveBoardNumbers(cells, d2);
          if (next) inner = Math.max(inner, evaluate(next));
        }
        cells[r][c] = 0;
        if (inner === -Infinity) inner = -5000;
        worst = Math.min(worst, inner);
      }
    }
    if (worst !== Infinity) score += worst * 0.6;

    if (score > bestScore) {
      bestScore = score;
      best = dir;
    }
  }
  return best;
}

/** Versión ligera de moveBoard sobre matrices de números (para mirar un paso adelante). */
function moveBoardNumbers(cells: number[][], dir: Direction): number[][] | null {
  const out = cells.map((r) => r.slice());
  let moved = false;
  const line = (get: (i: number) => number, set: (i: number, v: number) => void) => {
    const vals: number[] = [];
    for (let i = 0; i < 4; i++) if (get(i)) vals.push(get(i));
    const merged: number[] = [];
    for (let i = 0; i < vals.length; i++) {
      if (vals[i] === vals[i + 1]) {
        merged.push(vals[i] * 2);
        i++;
      } else merged.push(vals[i]);
    }
    for (let i = 0; i < 4; i++) {
      const nv = merged[i] ?? 0;
      if (nv !== get(i)) moved = true;
      set(i, nv);
    }
  };
  for (let k = 0; k < 4; k++) {
    if (dir === 'LEFT') line((i) => out[k][i], (i, v) => (out[k][i] = v));
    if (dir === 'RIGHT') line((i) => out[k][3 - i], (i, v) => (out[k][3 - i] = v));
    if (dir === 'UP') line((i) => out[i][k], (i, v) => (out[i][k] = v));
    if (dir === 'DOWN') line((i) => out[3 - i][k], (i, v) => (out[3 - i][k] = v));
  }
  return moved ? out : null;
}
