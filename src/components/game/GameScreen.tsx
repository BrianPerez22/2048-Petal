'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, History, Lock, Music2, RotateCcw, Undo2 } from 'lucide-react';
import { useGame } from '../../game/GameContext';
import { MAX_UNDOS_LIMIT } from '../../game/reducer';
import { useKeyboard } from '../../hooks/useKeyboard';
import { useSwipe } from '../../hooks/useSwipe';
import BoardView from '../board/BoardView';
import { DaisyPetalSVG } from '../FlowerIcons';
import CountUp from '../reactbits/CountUp';
import GradientText from '../reactbits/GradientText';
import IconButton from '../ui/IconButton';
import TextButton from '../ui/TextButton';
import GameOverlay from './GameOverlay';
import HistorySheet from './HistorySheet';
import MergePetals from './MergePetals';

const Stat = ({ label, value, tone }: { label: string; value: number; tone: string }) => (
  <div className="flex min-w-0 flex-col items-center landscape:items-start">
    <span className={`text-[0.68rem] font-semibold uppercase tracking-[0.28em] ${tone}`}>{label}</span>
    <CountUp
      to={value}
      trigger="load"
      duration={0.5}
      className="font-display text-[clamp(1.8rem,min(9vw,6dvh),3rem)] font-black leading-none tabular-nums text-amber-50"
    />
  </div>
);

export default function GameScreen() {
  const { state, move, undo, newGame, setMaxUndos, toggleSound, dismissWin } = useGame();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const musicRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const music = musicRef.current;
    return () => music?.pause();
  }, []);

  const toggleMusic = () => {
    const music = musicRef.current;
    if (!music) return;
    if (music.paused) {
      void music.play().catch(() => setMusicPlaying(!music.paused));
    } else {
      music.pause();
    }
  };

  useKeyboard({ onMove: move, onUndo: undo, onToggleSound: toggleSound }, !historyOpen);
  const swipe = useSwipe(move);

  const canUndo = state.undoStack.length > 0 && state.undosRemaining > 0 && !state.gameOver;
  const closeHistory = useCallback(() => setHistoryOpen(false), []);

  return (
    <main
      {...swipe}
      className="relative mx-auto flex h-dvh w-full max-w-6xl touch-none flex-col gap-1 overflow-hidden overscroll-none px-[max(1rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))] landscape:flex-row landscape:items-stretch landscape:gap-6 landscape:px-[max(1.5rem,env(safe-area-inset-left))]"
    >
      <audio
        ref={musicRef}
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/audio/petal-chill.mp3`}
        preload="none"
        loop
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onError={() => setMusicPlaying(false)}
      />
      {/* Columna de información: arriba en vertical, a la izquierda en horizontal */}
      <section className="flex shrink-0 flex-col gap-2 landscape:w-[min(22rem,38vw)] landscape:justify-between landscape:py-2">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 py-1" aria-label="Ir al inicio">
            <DaisyPetalSVG className="h-8 w-8 text-amber-50" />
            <GradientText
              colors={['#fcd34d', '#fb923c', '#fda4af', '#fcd34d']}
              animationSpeed={7}
              className="font-display text-2xl font-black"
            >
              2048 Petal
            </GradientText>
          </Link>
          <div className="flex shrink-0 items-center">
            <IconButton label="Historial de partidas" onClick={() => setHistoryOpen(true)}>
              <History className="h-5 w-5" />
            </IconButton>
            <IconButton label="Efectos de sonido" aria-pressed={state.soundEnabled} onClick={toggleSound}>
              <span className={`text-sm font-bold ${state.soundEnabled ? 'text-amber-300' : 'line-through opacity-60'}`}>
                FX
              </span>
            </IconButton>
            <IconButton label="Música de fondo" aria-pressed={musicPlaying} onClick={toggleMusic}>
              <Music2 className={`h-5 w-5 ${musicPlaying ? 'text-amber-300' : 'opacity-60'}`} />
            </IconButton>
          </div>
        </header>

        <div className="flex items-end justify-around landscape:justify-start landscape:gap-12 landscape:py-3">
          <Stat label="Puntaje" value={state.score} tone="text-amber-400" />
          <Stat label="Mejor" value={state.bestScore} tone="text-rose-300" />
        </div>

        {/* Controles: texto limpio, sin botones con caja (en horizontal pasan a la columna) */}
        <div className="hidden flex-col gap-3 landscape:flex">
          <Controls
            id="max-undo-side"
            canUndo={canUndo}
            undosRemaining={state.undosRemaining}
            maxUndos={state.maxUndos}
            locked={state.undoLimitLocked}
            onUndo={undo}
            onRestart={newGame}
            onChangeMaxUndos={setMaxUndos}
          />
        </div>
      </section>

      {/* Área del tablero: contenedor de tamaño → el tablero es el mayor cuadrado que cabe */}
      <section className="min-h-0 flex-1 [container-type:size]">
        <div className="grid h-full w-full place-items-center">
          {state.ready && (
            <BoardView
              board={state.board}
              className="shrink-0"
              style={{ width: 'min(100cqw, 100cqh, 46rem)' }}
            >
              <MergePetals board={state.board} event={state.sound} score={state.score} />
              {(state.gameOver || state.gameWon) && (
                <GameOverlay
                  gameOver={state.gameOver}
                  gameWon={state.gameWon}
                  score={state.score}
                  onContinue={dismissWin}
                  onRestart={newGame}
                />
              )}
            </BoardView>
          )}
        </div>
      </section>

      {/* Controles en vertical: debajo del tablero */}
      <section className="flex shrink-0 flex-col gap-1 landscape:hidden">
        <Controls
          id="max-undo-bottom"
          canUndo={canUndo}
          undosRemaining={state.undosRemaining}
          maxUndos={state.maxUndos}
          locked={state.undoLimitLocked}
          onUndo={undo}
          onRestart={newGame}
          onChangeMaxUndos={setMaxUndos}
        />
      </section>

      <HistorySheet
        open={historyOpen}
        records={state.records}
        bestScore={state.bestScore}
        onClose={closeHistory}
      />
    </main>
  );
}

interface ControlsProps {
  id: string;
  canUndo: boolean;
  undosRemaining: number;
  maxUndos: number;
  locked: boolean;
  onUndo: () => void;
  onRestart: () => void;
  onChangeMaxUndos: (n: number) => void;
}

function Controls({ id, canUndo, undosRemaining, maxUndos, locked, onUndo, onRestart, onChangeMaxUndos }: ControlsProps) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-3 landscape:justify-start landscape:gap-x-1">
        <TextButton tone="gold" onClick={onUndo} disabled={!canUndo} icon={<Undo2 className="h-4 w-4" />}>
          Deshacer ({undosRemaining})
        </TextButton>
        <TextButton onClick={onRestart} icon={<RotateCcw className="h-4 w-4" />}>
          Reiniciar
        </TextButton>
        <Link
          href="/tutorial"
          className="group inline-flex min-h-11 items-center gap-2 px-2 text-[0.95rem] font-semibold tracking-wide text-slate-200/80 transition hover:text-amber-200"
        >
          <BookOpen className="h-4 w-4" />
          Tutorial
        </Link>
      </div>

      <div className="flex items-center gap-3 px-2" data-noswipe>
        <label htmlFor={id} className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
          {locked && <Lock className="h-3 w-3" />}
          Deshacer máx. <span className="font-bold text-amber-300">{maxUndos}</span>
        </label>
        <input
          id={id}
          type="range"
          className="petal-range"
          min={0}
          max={MAX_UNDOS_LIMIT}
          value={maxUndos}
          disabled={locked}
          style={{ ['--fill' as string]: `${(maxUndos / MAX_UNDOS_LIMIT) * 100}%` }}
          onChange={(e) => onChangeMaxUndos(parseInt(e.target.value, 10))}
        />
      </div>
      <p className="px-2 text-center text-[0.68rem] text-slate-500 landscape:text-left">
        {locked ? 'Límite bloqueado: reinicia para cambiarlo.' : 'Ajústalo antes de tu primer movimiento.'}
      </p>
    </>
  );
}
