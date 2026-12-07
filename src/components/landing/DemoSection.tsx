'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { useInView } from 'motion/react';
import BoardView from '../board/BoardView';
import FadeContent from '../reactbits/FadeContent';
import { useDemoGame } from '../../hooks/useDemoGame';

const MIN_SPEED = 0.5;
const MAX_SPEED = 3;
const SPEED_STEP = 0.5;

/** Un bot juega solo al 2048 mientras esta sección está en pantalla. */
export default function DemoSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [speed, setSpeed] = useState(1);
  const demo = useDemoGame(inView, speed);
  const speedLabel = `${speed.toLocaleString('es')}×`;
  const { moveInterval } = demo;

  return (
    <section
      id="demo"
      ref={ref}
      className="relative flex min-h-dvh items-center justify-center px-[max(1.5rem,env(safe-area-inset-left))] py-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-[4dvh] landscape:flex-row landscape:justify-between landscape:gap-12">
        <FadeContent blur duration={900} className="flex max-w-md flex-col items-center text-center landscape:items-start landscape:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-300">Así se juega</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,min(8vw,7dvh),3.6rem)] font-black leading-[1.02] text-amber-50">
            Míralo florecer
          </h2>
          <p className="mt-3 text-[clamp(1rem,min(4vw,3.4dvh),1.2rem)] leading-relaxed text-slate-300">
            Cada deslizamiento mueve todas las fichas. Cuando dos iguales chocan, se fusionan en una más grande. Llega
            al 2048 antes de que el tablero se llene.
          </p>

          <div className="mt-5 grid w-full grid-cols-3 items-end gap-3">
            <div className="flex flex-col items-center landscape:items-start">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-amber-400">Puntaje</span>
              <span className="font-display text-[clamp(1.8rem,min(9vw,6dvh),3rem)] font-black leading-none tabular-nums text-amber-50">
                {demo.score.toLocaleString('es')}
              </span>
            </div>
            <div className="flex flex-col items-center landscape:items-start">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-rose-300">Mayor ficha</span>
              <span
                className={`font-display text-[clamp(1.8rem,min(9vw,6dvh),3rem)] font-black leading-none tabular-nums transition-colors ${
                  demo.won ? 'text-amber-300' : 'text-amber-50'
                }`}
              >
                {demo.highest}
              </span>
            </div>
            <button
              type="button"
              className="flex min-h-11 flex-col items-center justify-end rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 landscape:items-start"
              aria-label={`Velocidad ${speedLabel}. Cambiar velocidad de la demo`}
              title="Cambiar velocidad de la demo"
              onClick={() => setSpeed((current) => current >= MAX_SPEED ? MIN_SPEED : current + SPEED_STEP)}
            >
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-amber-400">Velocidad</span>
              <span className="font-display text-[clamp(1.8rem,min(9vw,6dvh),3rem)] font-black leading-none tabular-nums text-amber-50 underline decoration-amber-300/50 decoration-dotted decoration-1 underline-offset-4">
                {speedLabel}
              </span>
            </button>
          </div>

          <p className={`mt-4 h-6 text-sm font-semibold text-amber-300 transition-opacity duration-500 ${demo.won ? 'opacity-100' : 'opacity-0'}`}>
            ¡Floreció el 2048! 🌻
          </p>
        </FadeContent>

        <BoardView
          key={demo.round}
          board={demo.board}
          className="w-[min(88vw,46dvh)] shrink-0 motion-safe:animate-[demo-board-in_260ms_ease-out_both] landscape:w-[min(46vw,78dvh)]"
          style={{
            '--tile-move-duration': `${Math.min(210, moveInterval * 0.6)}ms`,
            '--tile-pop-delay': `${Math.min(175, moveInterval * 0.5)}ms`,
            '--tile-pop-duration': `${Math.min(160, moveInterval * 0.4)}ms`,
          } as CSSProperties}
        />
      </div>
    </section>
  );
}
