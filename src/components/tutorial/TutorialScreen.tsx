'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, X } from 'lucide-react';
import { DaisyPetalSVG } from '../FlowerIcons';
import IconButton from '../ui/IconButton';
import StepStage from './StepStage';
import { STEPS } from './steps';

export default function TutorialScreen() {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];

  const next = useCallback(() => setIndex((i) => Math.min(STEPS.length - 1, i + 1)), []);
  const back = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const restart = useCallback(() => setIndex(0), []);

  return (
    <main className="relative mx-auto flex h-dvh w-full max-w-6xl flex-col overflow-hidden overscroll-none px-[max(1rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.25rem,env(safe-area-inset-top))] landscape:px-[max(1.5rem,env(safe-area-inset-left))]">
      <header className="flex shrink-0 items-center justify-between gap-2">
        <IconButton label="Paso anterior" onClick={back} disabled={index === 0}>
          <ArrowLeft className="h-5 w-5" />
        </IconButton>

        {/* Progreso: una margarita por paso; las ya vistas se pueden volver a visitar */}
        <nav className="flex items-center gap-1.5" aria-label="Pasos del tutorial">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => i <= index && setIndex(i)}
              disabled={i > index}
              aria-label={`Paso ${i + 1}: ${s.title}`}
              aria-current={i === index ? 'step' : undefined}
              className="grid h-7 w-5 place-items-center disabled:cursor-default sm:w-6"
            >
              <DaisyPetalSVG
                className={`transition-all duration-300 ${
                  i === index
                    ? 'h-5 w-5 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)]'
                    : i < index
                      ? 'h-3.5 w-3.5 text-amber-100/80'
                      : 'h-3 w-3 text-white opacity-20'
                }`}
              />
            </button>
          ))}
        </nav>

        <Link
          href="/jugar"
          aria-label="Saltar tutorial e ir a jugar"
          className="grid h-11 w-11 place-items-center rounded-full text-amber-100/70 transition-colors hover:text-amber-300"
        >
          <X className="h-5 w-5" />
        </Link>
      </header>

      <StepStage key={step.id} step={step} isLast={index === STEPS.length - 1} onNext={next} onRestart={restart} />
    </main>
  );
}
