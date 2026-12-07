'use client';

import { ChevronDown } from 'lucide-react';
import BlurText from '../reactbits/BlurText';
import GradientText from '../reactbits/GradientText';
import ShinyText from '../reactbits/ShinyText';
import SplitText from '../reactbits/SplitText';
import HeroBloom from './HeroBloom';

/** Portada estilo paisaje: título enorme a la izquierda y girasol a la derecha (en vertical, apilados). */
export default function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center px-[max(1.5rem,env(safe-area-inset-left))] pb-24 pt-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-[3dvh] text-center landscape:flex-row landscape:justify-between landscape:gap-10 landscape:text-left">
        <div className="flex min-w-0 flex-col items-center landscape:items-start">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] sm:text-sm">
            <ShinyText text="Pétalos & Girasoles" color="#f59e0b" shineColor="#fff7d6" speed={3} />
          </p>

          <h1 className="mt-2 font-display font-black leading-[0.8] tracking-tight">
            <span className="block">
              <GradientText
                colors={['#fde68a', '#fbbf24', '#fb923c', '#fda4af', '#fde68a']}
                animationSpeed={9}
                className="!mx-0 text-[clamp(5rem,min(31vw,27dvh),12rem)]"
              >
                2048
              </GradientText>
            </span>
            <SplitText
              text="Petal"
              tag="span"
              trigger="load"
              effect="rise"
              delay={70}
              className="block pr-[0.2em] text-[clamp(3rem,min(19vw,16dvh),7.5rem)] font-semibold italic !text-amber-50"
            />
          </h1>

          <BlurText
            text="El clásico 2048, vestido de flores. Desliza, combina números iguales y haz florecer el girasol dorado."
            trigger="load"
            animateBy="words"
            delay={60}
            className="mt-5 max-w-[34ch] justify-center text-[clamp(1rem,min(4.2vw,3.6dvh),1.35rem)] leading-relaxed text-slate-300 landscape:justify-start"
          />

          <p className="mt-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.28em] text-amber-200/80">
            <span>Desliza</span>
            <span className="text-amber-500">✿</span>
            <span>Combina</span>
            <span className="text-amber-500">✿</span>
            <span>Florece</span>
          </p>
        </div>

        <HeroBloom className="w-[min(46vw,30dvh)] shrink-0 landscape:w-[min(36vw,68dvh)]" />
      </div>

      <a
        href="#demo"
        aria-label="Bajar para ver la demostración"
        className="absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] flex animate-bob flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-amber-200/70"
      >
        <span>Mira cómo se juega</span>
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
