'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, Undo2 } from 'lucide-react';
import type { Board, Direction } from '../../types';
import { addRandomTile, boardFromNumbers, cloneBoard, hasAnyMove, moveBoard } from '../../game/logic';
import { useGame } from '../../game/GameContext';
import { playTileSound } from '../../lib/audio';
import { useKeyboard } from '../../hooks/useKeyboard';
import { useSwipe } from '../../hooks/useSwipe';
import BoardView from '../board/BoardView';
import { DaisyPetalSVG, SunflowerSVG } from '../FlowerIcons';
import BlurText from '../reactbits/BlurText';
import ShinyText from '../reactbits/ShinyText';
import StarBorder from '../reactbits/StarBorder';
import TextButton from '../ui/TextButton';
import BodyText from './BodyText';
import KeyCap from './KeyCap';
import type { SceneStats, Step } from './steps';

interface StepStageProps {
  step: Step;
  isLast: boolean;
  onNext: () => void;
  onRestart: () => void;
}

/** Fila de pétalos que se encienden: progreso del reto actual. */
function Petals({ done, total }: { done: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`${done} de ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <DaisyPetalSVG
          key={i}
          className={`h-5 w-5 text-amber-50 transition-all duration-300 ${
            i < done ? 'scale-100 opacity-100' : 'scale-75 opacity-20 grayscale'
          }`}
        />
      ))}
    </div>
  );
}

export default function StepStage({ step, isLast, onNext, onRestart }: StepStageProps) {
  const { state: game, toggleSound } = useGame();

  const initial = useCallback(
    (): Board => boardFromNumbers(step.cells ?? [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]),
    [step]
  );

  const [board, setBoard] = useState<Board>(initial);
  const [history, setHistory] = useState<Board[]>([]);
  const [moves, setMoves] = useState(0);
  const [undone, setUndone] = useState(0);
  const [sliderMoved, setSliderMoved] = useState(0);
  const [soundToggled, setSoundToggled] = useState(0);
  const [limit, setLimit] = useState(6);
  const [shake, setShake] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stats: SceneStats = { board, moves, undone, sliderMoved, soundToggled };
  const done = step.kind === 'final' ? true : step.goal(stats);
  const progress = step.progress?.(stats);

  const flash = useCallback((msg: string) => {
    setNotice(msg);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2600);
  }, []);

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

  const handleMove = useCallback(
    (dir: Direction) => {
      if (step.kind !== 'board') return;
      if (step.allowed && !step.allowed.includes(dir)) {
        setShake((n) => n + 1);
        flash(step.blockedMsg ?? 'Esa dirección no se usa en este reto.');
        return;
      }
      const res = moveBoard(board, dir);
      if (!res.moved) return;

      const next = step.spawn === 'random' ? addRandomTile(res.board) : res.board;
      setHistory((h) => [...h, cloneBoard(board, true)]);
      setBoard(next);
      setMoves((n) => n + 1);
      setNotice(null);
      if (game.soundEnabled) playTileSound(res.merged);

      // Sin salida con las direcciones permitidas: reiniciamos el reto con un aviso amable.
      if (step.spawn === 'random' && !hasAnyMove(next, step.allowed)) {
        flash('Sin espacio para seguir. ¡Lo intentamos de nuevo!');
        setTimeout(() => {
          setBoard(initial());
          setHistory([]);
          setMoves(0);
        }, 1400);
      }
    },
    [board, step, flash, game.soundEnabled, initial]
  );

  const handleUndo = useCallback(() => {
    if (!step.undo || history.length === 0) return;
    const prev = history[history.length - 1];
    setBoard(prev);
    setHistory((h) => h.slice(0, -1));
    setUndone((n) => n + 1);
    if (game.soundEnabled) playTileSound(false);
  }, [step.undo, history, game.soundEnabled]);

  const handleSound = useCallback(() => {
    toggleSound();
    setSoundToggled((n) => n + 1);
  }, [toggleSound]);

  // Al salir del paso de sonido dejamos el sonido como estaba antes (si se pulsó un número impar de veces).
  const toggledRef = useRef(0);
  toggledRef.current = soundToggled;
  useEffect(
    () => () => {
      if (step.kind === 'sound' && toggledRef.current % 2 === 1) toggleSound();
    },
    [step.kind, toggleSound]
  );

  const reset = useCallback(() => {
    setBoard(initial());
    setHistory([]);
    setMoves(0);
    setUndone(0);
    setNotice(null);
  }, [initial]);

  useKeyboard(
    {
      onMove: handleMove,
      onUndo: step.undo ? handleUndo : undefined,
      onToggleSound: step.kind === 'sound' ? handleSound : undefined,
    },
    step.kind === 'board' || step.kind === 'sound'
  );

  // Enter / espacio continúan cuando el reto está completo
  useEffect(() => {
    if (!done || step.kind === 'final') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || (e.key === ' ' && step.kind !== 'board')) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, step.kind, onNext]);

  const swipe = useSwipe(handleMove);
  const showHint = step.kind === 'board' && !done ? step.hint ?? null : null;

  return (
    <div className="tut-grid min-h-0 flex-1" {...(step.kind === 'board' ? swipe : {})}>
      {/* TEXTO: se funde con el fondo, sin tarjeta */}
      <section
        data-noswipe
        className="tut-text scroll-thin touch-pan-y overflow-y-auto px-1 py-2 text-center landscape:flex landscape:flex-col landscape:justify-center landscape:text-left"
      >
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-amber-400">
          <ShinyText text={isLast ? 'Último paso' : 'Tu turno'} color="#f59e0b" shineColor="#fff7d6" speed={2.6} />
        </p>
        <BlurText
          key={step.id}
          text={step.title}
          trigger="load"
          animateBy="words"
          delay={90}
          className="mt-1 justify-center font-display text-[clamp(1.7rem,min(7.5vw,6.5dvh),3rem)] font-black leading-[1.05] text-amber-50 landscape:justify-start"
        />
        <p className="mt-2 text-[clamp(1rem,min(4vw,3.4dvh),1.25rem)] leading-relaxed text-slate-200">
          <BodyText text={step.body} />
        </p>
        {step.tip && <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.tip}</p>}
      </section>

      {/* ESCENARIO */}
      <section className="tut-stage min-h-0 touch-none [container-type:size]">
        <div className="grid h-full w-full place-items-center">
          {step.kind === 'board' && (
            <div key={shake} className={shake ? 'animate-shake' : ''} style={{ width: 'min(100cqw, 100cqh, 36rem)' }}>
              <BoardView board={board} highlight={done ? undefined : step.highlight} hint={showHint} className="w-full" />
            </div>
          )}

          {step.kind === 'slider' && (
            <div className="w-[min(100cqw,28rem)] px-3" data-noswipe>
              <div className="flex items-baseline justify-center gap-3">
                <span className="font-display text-[clamp(3.5rem,18cqmin,6rem)] font-black leading-none tabular-nums text-amber-300">
                  {limit}
                </span>
                <span className="text-sm text-slate-400">deshacer máx.</span>
              </div>
              <div className="my-4 flex justify-between gap-1" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <DaisyPetalSVG
                    key={i}
                    className={`h-[8cqmin] w-[8cqmin] max-h-8 max-w-8 text-amber-50 transition-all duration-200 ${
                      i < limit ? 'scale-100 opacity-100' : 'scale-75 opacity-15 grayscale'
                    }`}
                  />
                ))}
              </div>
              <input
                type="range"
                className="petal-range"
                min={0}
                max={10}
                value={limit}
                aria-label="Máximo de deshacer"
                style={{ ['--fill' as string]: `${limit * 10}%` }}
                onChange={(e) => {
                  setLimit(parseInt(e.target.value, 10));
                  setSliderMoved((n) => n + 1);
                }}
              />
            </div>
          )}

          {step.kind === 'sound' && (
            <button
              type="button"
              onClick={handleSound}
              aria-label="Efectos de sonido"
              aria-pressed={game.soundEnabled}
              className="flex flex-col items-center gap-4"
            >
              <span className={`font-display text-[min(26cqmin,8rem)] font-black leading-none ${game.soundEnabled ? 'text-amber-300' : 'text-slate-500 line-through'}`}>
                FX
              </span>
              <span className="text-sm text-slate-400">
                Efectos {game.soundEnabled ? 'activados' : 'silenciados'} · <KeyCap>M</KeyCap>
              </span>
            </button>
          )}

          {step.kind === 'final' && (
            <SunflowerSVG className="h-[min(70cqmin,16rem)] w-[min(70cqmin,16rem)] animate-spin-slow drop-shadow-[0_0_40px_rgba(251,191,36,0.55)]" />
          )}
        </div>
      </section>

      {/* PIE: aviso / progreso / continuar */}
      <section className="tut-foot touch-none px-1 pb-1 pt-3" data-noswipe>
        <div className="mx-auto flex min-h-[5.5rem] flex-col items-center justify-end gap-2 landscape:items-start landscape:justify-start">
          {notice && (
            <p key={notice} className="animate-rise text-center text-sm font-medium text-rose-300 landscape:text-left">
              {notice}
            </p>
          )}

          {!done && !notice && progress && (
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Petals done={progress[0]} total={progress[1]} />
              <span className="tabular-nums">
                {progress[0]}/{progress[1]}
              </span>
            </div>
          )}

          {step.kind === 'board' && (
            <div className="flex items-center gap-1">
              {step.undo && (
                <TextButton
                  tone="gold"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  icon={<Undo2 className="h-4 w-4" />}
                >
                  Deshacer
                </TextButton>
              )}
              <TextButton onClick={reset} icon={<RotateCcw className="h-4 w-4" />}>
                Reiniciar reto
              </TextButton>
            </div>
          )}

          {done && step.kind !== 'final' && (
            <div className="flex animate-rise flex-col items-center gap-2 landscape:items-start">
              <p className="flex items-center gap-2 text-center text-[0.95rem] font-semibold text-emerald-300 landscape:text-left">
                <Check className="h-5 w-5 shrink-0" />
                {step.success}
              </p>
              <StarBorder
                onClick={onNext}
                radius={999}
                duration={2.6}
                color="#fde68a"
                backgroundColor="linear-gradient(135deg,#f59e0b,#ea580c)"
                textColor="#1c1003"
                className="px-8 py-3 text-base font-bold"
              >
                Continuar
                <ArrowRight className="h-5 w-5" />
              </StarBorder>
            </div>
          )}

          {step.kind === 'final' && (
            <div className="flex flex-col items-center gap-2 landscape:items-start">
              <Link href="/jugar" className="contents">
                <StarBorder
                  as="div"
                  radius={999}
                  duration={2.6}
                  color="#fde68a"
                  backgroundColor="linear-gradient(135deg,#f59e0b,#ea580c)"
                  textColor="#1c1003"
                  className="px-10 py-4 text-xl font-bold"
                >
                  Jugar ahora
                  <ArrowRight className="h-6 w-6" />
                </StarBorder>
              </Link>
              <TextButton onClick={onRestart} icon={<RotateCcw className="h-4 w-4" />}>
                Repetir tutorial
              </TextButton>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
