import type { CSSProperties } from 'react';

interface TileLook {
  bg: string;
  fg: string;
  glow: string;
}

const LOOKS: Record<number, TileLook> = {
  2: { bg: 'linear-gradient(145deg,#fdf6e8,#f1e6d0)', fg: '#4a3a22', glow: 'rgba(253,246,232,0.10)' },
  4: { bg: 'linear-gradient(145deg,#fde8bd,#f9d68f)', fg: '#58390c', glow: 'rgba(249,214,143,0.18)' },
  8: { bg: 'linear-gradient(145deg,#fdba74,#fb923c)', fg: '#4a1d04', glow: 'rgba(251,146,60,0.30)' },
  16: { bg: 'linear-gradient(145deg,#fb923c,#f97316)', fg: '#ffffff', glow: 'rgba(249,115,22,0.35)' },
  32: { bg: 'linear-gradient(145deg,#f97316,#ea580c)', fg: '#ffffff', glow: 'rgba(234,88,12,0.40)' },
  64: { bg: 'linear-gradient(145deg,#ef4444,#dc2626)', fg: '#ffffff', glow: 'rgba(239,68,68,0.45)' },
  128: { bg: 'linear-gradient(145deg,#fcd34d,#f59e0b)', fg: '#3b2200', glow: 'rgba(251,191,36,0.55)' },
  256: { bg: 'linear-gradient(145deg,#fb7185,#e11d48)', fg: '#ffffff', glow: 'rgba(251,113,133,0.55)' },
  512: { bg: 'linear-gradient(145deg,#f472b6,#db2777)', fg: '#ffffff', glow: 'rgba(244,114,182,0.60)' },
  1024: { bg: 'linear-gradient(145deg,#c084fc,#9333ea)', fg: '#ffffff', glow: 'rgba(192,132,252,0.60)' },
  2048: {
    bg: 'linear-gradient(135deg,#fde047,#f59e0b 45%,#f43f5e)',
    fg: '#ffffff',
    glow: 'rgba(253,224,71,0.85)',
  },
};

const BEYOND: TileLook = {
  bg: 'linear-gradient(145deg,#38bdf8,#6366f1)',
  fg: '#ffffff',
  glow: 'rgba(99,102,241,0.65)',
};

export const getTileLook = (value: number): TileLook => LOOKS[value] ?? BEYOND;

/** Estilo en línea de la ficha: degradado, color de texto y resplandor suave. */
export const getTileStyle = (value: number, merged?: boolean): CSSProperties => {
  const look = getTileLook(value);
  return {
    background: look.bg,
    color: look.fg,
    boxShadow: merged
      ? `0 0 0 0.45cqw rgba(255,236,170,0.9), 0 0 5cqw ${look.glow}`
      : `0 0.6cqw 1.6cqw rgba(0,0,0,0.35), 0 0 ${value >= 128 ? 4 : 1.5}cqw ${look.glow}`,
  };
};

/** Tamaño de letra relativo al ancho del tablero (unidades cqw). Escala igual en cualquier pantalla. */
export const tileFontSize = (value: number): string => {
  const digits = String(value).length;
  if (digits <= 2) return '9.4cqw';
  if (digits === 3) return '7.8cqw';
  if (digits === 4) return '6.3cqw';
  return '5cqw';
};
