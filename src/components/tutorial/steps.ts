import type { Board, Direction } from '../../types';

/** Lo que el tutorial sabe del tablero de práctica después de cada acción. */
export interface SceneStats {
  board: Board;
  /** Movimientos válidos (que movieron algo). */
  moves: number;
  /** Veces que se usó Deshacer. */
  undone: number;
  /** Veces que se movió el slider (paso del límite de deshacer). */
  sliderMoved: number;
  /** Veces que se activó/silenció el sonido. */
  soundToggled: number;
}

export type StepKind = 'board' | 'slider' | 'sound' | 'final';

export interface Step {
  id: string;
  kind: StepKind;
  title: string;
  /** Instrucción principal. Admite {keys} para mostrar el texto de controles según el dispositivo. */
  body: string;
  /** Línea pequeña con el truco o la razón. */
  tip?: string;
  /** Texto que aparece al completar el reto. */
  success: string;
  // --- paso con tablero ---
  cells?: number[][];
  spawn?: 'none' | 'random';
  /** Direcciones permitidas; el resto se bloquea con un aviso. */
  allowed?: Direction[];
  blockedMsg?: string;
  hint?: Direction;
  highlight?: [number, number][];
  undo?: boolean;
  goal: (s: SceneStats) => boolean;
  /** Progreso visible: [hechos, total]. */
  progress?: (s: SceneStats) => [number, number];
}

const cell = (s: SceneStats, r: number, c: number) => s.board[r][c]?.value ?? 0;
const count = (s: SceneStats, value: number) => s.board.flat().filter((t) => t?.value === value).length;
const has = (s: SceneStats, value: number) => count(s, value) > 0;

export const STEPS: Step[] = [
  {
    id: 'mover',
    kind: 'board',
    title: 'Mueve las fichas',
    body: '{keys} Todas las fichas se deslizan hasta chocar con el borde o con otra ficha.',
    tip: 'Cada movimiento hace nacer una ficha nueva: un 2 o, a veces, un 4.',
    success: '¡Así se mueve todo el tablero!',
    cells: [
      [0, 0, 0, 0],
      [0, 2, 0, 0],
      [0, 0, 2, 0],
      [0, 0, 0, 0],
    ],
    spawn: 'random',
    goal: (s) => s.moves >= 3,
    progress: (s) => [Math.min(s.moves, 3), 3],
  },
  {
    id: 'fusionar',
    kind: 'board',
    title: 'Junta las iguales',
    body: 'Cuando dos fichas con el mismo número chocan, se fusionan en una del doble. Empuja las dos hacia abajo.',
    tip: '2 + 2 = 4, 4 + 4 = 8… hasta llegar a 2048.',
    success: '¡Fusión! Dos 2 se hicieron un 4.',
    cells: [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 2, 0],
      [0, 0, 2, 4],
    ],
    spawn: 'none',
    hint: 'DOWN',
    highlight: [
      [2, 2],
      [3, 2],
    ],
    goal: (s) => count(s, 4) >= 2 || has(s, 8),
  },
  {
    id: 'esquina',
    kind: 'board',
    title: 'Elige una esquina',
    body: 'Lleva tu ficha más grande a una esquina de abajo… y no la sueltes nunca.',
    tip: 'Las fichas grandes juntas en un rincón dejan el resto del tablero libre para maniobrar.',
    success: '¡Esa esquina ahora es su casa!',
    cells: [
      [0, 0, 0, 0],
      [0, 0, 0, 2],
      [0, 0, 0, 0],
      [0, 128, 0, 4],
    ],
    spawn: 'none',
    hint: 'LEFT',
    highlight: [[3, 1]],
    allowed: ['LEFT', 'RIGHT', 'DOWN'],
    blockedMsg: 'Subir ↑ sacaría tu ficha grande de la fila de abajo. Guárdalo para emergencias.',
    goal: (s) => cell(s, 3, 0) === 128 || cell(s, 3, 3) === 128,
  },
  {
    id: 'sin-subir',
    kind: 'board',
    title: 'Solo ← → ↓',
    body: 'Mantén las grandes en la fila de abajo y juega usando solo tres direcciones. Haz 6 movimientos sin tocar ↑.',
    tip: 'La fila de abajo se llena sin moverse, así que nada se descoloca.',
    success: '¡Fila de abajo intacta!',
    cells: [
      [0, 0, 0, 0],
      [0, 0, 0, 2],
      [0, 0, 4, 0],
      [64, 32, 16, 8],
    ],
    spawn: 'random',
    allowed: ['LEFT', 'RIGHT', 'DOWN'],
    blockedMsg: '¡Ahí no! Subir ↑ rompe la fila de abajo. Usa ← → ↓.',
    highlight: [
      [3, 0],
      [3, 1],
      [3, 2],
      [3, 3],
    ],
    goal: (s) => s.moves >= 6,
    progress: (s) => [Math.min(s.moves, 6), 6],
  },
  {
    id: 'serpiente',
    kind: 'board',
    title: 'La fila de arriba, al revés',
    body: 'La siguiente fila se arma en sentido contrario, como una serpiente: así el 64 queda justo sobre el 128.',
    tip: 'Fila de abajo: 1024 · 512 · 256 · 128. Fila siguiente: … · 32 · 64, de izquierda a derecha.',
    success: '¡Zigzag perfecto! El 64 quedó sobre el 128.',
    cells: [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [16, 0, 32, 32],
      [1024, 512, 256, 128],
    ],
    spawn: 'none',
    hint: 'RIGHT',
    allowed: ['LEFT', 'RIGHT', 'DOWN'],
    blockedMsg: 'Esta vez tampoco subimos ↑.',
    highlight: [
      [2, 2],
      [2, 3],
    ],
    goal: (s) => cell(s, 2, 3) === 64,
  },
  {
    id: 'florecer',
    kind: 'board',
    title: 'Haz florecer el 2048',
    body: 'Con la cadena armada, todo se funde en cascada. Junta las dos 1024.',
    tip: 'Y ahí no acaba: puedes seguir jugando hasta que el tablero ya no aguante más.',
    success: '¡Floreció el 2048! 🌻',
    cells: [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [1024, 1024, 0, 0],
    ],
    spawn: 'none',
    hint: 'LEFT',
    highlight: [
      [3, 0],
      [3, 1],
    ],
    goal: (s) => has(s, 2048),
  },
  {
    id: 'deshacer',
    kind: 'board',
    title: 'Deshacer un error',
    body: 'Haz un movimiento y vuelve atrás. {undoKeys}',
    tip: 'Cada deshacer gasta uno de tus intentos, ¡úsalos con cabeza!',
    success: '¡Como si nada hubiera pasado!',
    cells: [
      [0, 0, 0, 0],
      [0, 2, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 4, 0],
    ],
    spawn: 'random',
    undo: true,
    goal: (s) => s.moves >= 1 && s.undone >= 1,
  },
  {
    id: 'limite',
    kind: 'slider',
    title: 'Cuántos deshacer',
    body: 'Tú decides cuántos movimientos puedes revertir, de 0 a 10. Mueve el control.',
    tip: 'Ajústalo ANTES de tu primer movimiento: después se bloquea.',
    success: '¡Eso es! Cada pétalo encendido es un movimiento que podrás deshacer.',
    goal: (s) => s.sliderMoved >= 1,
  },
  {
    id: 'sonido',
    kind: 'sound',
    title: 'Efectos de sonido',
    body: '{soundKeys}',
    tip: 'Puedes cambiarlo cuando quieras, también dentro de la partida.',
    success: '¡Listo! Vuelve a pulsarlo para dejarlo como te guste.',
    goal: (s) => s.soundToggled >= 1,
  },
  {
    id: 'final',
    kind: 'final',
    title: '¡Ya sabes jugar!',
    body: 'Recuerda: fichas grandes en una esquina, solo tres direcciones y mucha paciencia.',
    tip: 'Planifica varios movimientos por adelantado.',
    success: '',
    goal: () => true,
  },
];
